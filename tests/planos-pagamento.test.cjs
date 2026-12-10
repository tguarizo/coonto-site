const {test,before}=require('node:test');const assert=require('node:assert/strict');
const ts=require('typescript'),fs=require('node:fs'),vm=require('node:vm'),{createHmac}=require('node:crypto');
const {PGlite}=require('@electric-sql/pglite');
function load(file,mocks={}){const mod={exports:{}};const source=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;vm.runInNewContext(source,{exports:mod.exports,module:mod,require:name=>mocks[name]||require(name),process,Buffer,console,crypto:globalThis.crypto,URL,Date,fetch:(...a)=>globalThis.fetch(...a)});return mod.exports;}
let db;const client={query:(sql,params)=>db.query(sql,params)};
const plans=load('lib/plans.ts',{'@/lib/db':{query:(s,p)=>db.query(s,p)},'@/lib/commercial':{formatBRL:c=>'R$ '+(c/100).toFixed(2).replace('.',',')}});
before(async()=>{db=new PGlite();for(let round=0;round<2;round++)for(const f of fs.readdirSync('db/migrations').filter(f=>f.endsWith('.sql')).sort())await db.exec(fs.readFileSync('db/migrations/'+f,'utf8'));
 await db.query("INSERT INTO users(id,email,name) VALUES('u1','u1@example.test','Leitora')");});

test('planos nascem fora de venda e só vendem com preço e validade',async()=>{
 const l=await plans.listPlans();assert.deepEqual(l.map(p=>p.id),['anual','passe']);
 assert.equal(l.every(p=>!p.active&&p.price_cents===null),true);
 assert.equal(plans.sellable({...l[0],active:true,price_cents:9990}),true);
 assert.equal(plans.sellable({...l[1],active:true,price_cents:8990}),false,'Passe sem data da última prova');
 assert.equal(plans.sellable({...l[1],active:true,price_cents:8990,access_until:'2000-01-01'}),false,'Passe vencido');
 assert.equal(plans.sellable({...l[1],active:true,price_cents:8990,access_until:'2999-12-01'}),true);
});
test('Passe vale até a data da prova, seja qual for o dia da compra; anual, 365 dias',()=>{
 const passe={access_until:'2027-12-01'},anual={duration_days:365,access_until:null};
 assert.equal(plans.accessEndsAt(passe,new Date('2027-01-10')).toISOString(),plans.accessEndsAt(passe,new Date('2027-09-10')).toISOString());
 assert.equal(Math.round((plans.accessEndsAt(anual,new Date('2027-01-01T00:00:00Z'))-new Date('2027-01-01T00:00:00Z'))/86400000),365);
});
test('pagamento confirmado libera acesso uma vez só e recusa valor diferente',async()=>{
 await db.query("INSERT INTO payment_orders(id,user_id,plan_id,amount_cents,provider,access_ends_at) VALUES('o1','u1','anual',9990,'mercadopago',NOW()+INTERVAL '365 days'),('o2','u1','anual',9990,'mercadopago',NOW()+INTERVAL '365 days')");
 assert.equal((await plans.markOrderPaid(client,'o2','mp-2',100)).ok,false);
 assert.equal((await db.query("SELECT status FROM payment_orders WHERE id='o2'")).rows[0].status,'pending');
 assert.equal(await plans.activePlanAccess('u1',(s,p)=>db.query(s,p)),null);
 const a=await plans.markOrderPaid(client,'o1','mp-1',9990),b=await plans.markOrderPaid(client,'o1','mp-1',9990);
 assert.equal(a.ok&&!a.already,true);assert.equal(b.already,true);
 assert.equal((await db.query("SELECT count(*)::int n FROM plan_access WHERE user_id='u1'")).rows[0].n,1);
 assert.ok(await plans.activePlanAccess('u1',(s,p)=>db.query(s,p)));
});
test('notificação do Mercado Pago: confere assinatura e usa a resposta do provedor',async()=>{
 const pay=load('lib/payments.ts');
 const saved={...process.env};Object.assign(process.env,{PAYMENT_PROVIDER:'mercadopago',MERCADOPAGO_ACCESS_TOKEN:'TEST-'+'x'.repeat(30),MERCADOPAGO_WEBHOOK_SECRET:'segredo'});
 const realFetch=globalThis.fetch;globalThis.fetch=async url=>({ok:true,json:async()=>({status:'approved',external_reference:'o9',transaction_amount:99.9,currency_id:'BRL',_url:String(url)})});
 try{
  const p=pay.paymentProvider();assert.equal(p.id,'mercadopago');
  const ts='1700000000',rid='req-1',v1=createHmac('sha256','segredo').update(`id:123;request-id:${rid};ts:${ts};`).digest('hex');
  const ok=new Request('https://site.test/api/pagamento/mercadopago',{method:'POST',headers:{'x-signature':`ts=${ts},v1=${v1}`,'x-request-id':rid}});
  assert.equal(JSON.stringify(await p.readNotification(ok,JSON.stringify({type:'payment',data:{id:'123'}}))),JSON.stringify({orderId:'o9',providerRef:'123',status:'paid',amountCents:9990}));
  const bad=new Request('https://site.test/x',{method:'POST',headers:{'x-signature':`ts=${ts},v1=${'0'.repeat(64)}`,'x-request-id':rid}});
  await assert.rejects(()=>p.readNotification(bad,JSON.stringify({type:'payment',data:{id:'123'}})),/assinatura_invalida/);
  assert.equal(await p.readNotification(ok,JSON.stringify({type:'merchant_order',data:{id:'1'}})),null);
  delete process.env.MERCADOPAGO_ACCESS_TOKEN;assert.equal(pay.paymentProvider(),null,'sem chave, nada é vendido');
 }finally{globalThis.fetch=realFetch;for(const k of Object.keys(process.env))if(!(k in saved))delete process.env[k];Object.assign(process.env,saved);}
});
