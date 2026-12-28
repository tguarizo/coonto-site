const {test,before,after}=require('node:test');
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),ts=require('typescript');
const {PGlite}=require('@electric-sql/pglite');
let db;const enviados=[];let falharSms=false;
function load(file,mocks){const mod={exports:{}};vm.runInNewContext(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{exports:mod.exports,module:mod,require:n=>mocks[n]||require(n),process,console,Buffer,crypto:require('node:crypto').webcrypto});return mod.exports;}
const query=(sql,params)=>db.query(sql,params);
const transaction=work=>db.transaction(tx=>work({query:(s,p)=>tx.query(s,p)}));
process.env.AUTH_SECRET='x'.repeat(40);process.env.CORPORATE_DOMAIN='corporate.test';
const contact=load('lib/login-contact.ts',{});
const corp=load('lib/corporate.ts',{'@/lib/db':{query},'@/lib/transaction':{transaction},'@/lib/login-contact':contact,
 '@/lib/message-provider.cjs':{sendEmail:async(to,s,t)=>{enviados.push({canal:'email',to,t});},sendSms:async(to,t)=>{if(falharSms)throw new Error('sms_submission_failed');enviados.push({canal:'sms',to,t});}}});
before(async()=>{
 db=new PGlite();for(let round=0;round<2;round++)for(const f of fs.readdirSync('db/migrations').filter(f=>f.endsWith('.sql')).sort())await db.exec(fs.readFileSync('db/migrations/'+f,'utf8'));
 await db.exec(`INSERT INTO users(id,email,name,role) VALUES('adm','adm@coonto.test','Admin','admin'),('intruso','x@outra.test','Intruso','member');`);
});
after(async()=>await db.close());

test('lista: aceita 3 ou 4 colunas, ignora cabeçalho e aponta erros',()=>{
 const r=corp.lerParticipantes('Nome;Apelido;E-mail;Celular\nRoberto Almeida;Beto;beto@emp.com;(11) 98765-4321\nAna Souza\tana@emp.com\t11 91234-5678\nSem Email;;x;11912345678\nRepetido Silva;Rep;beto@emp.com;11999998888\nCel Ruim;C;c@emp.com;1234');
 assert.equal(r.ok.length,2);assert.equal(r.ok[0].apelido,'Beto');assert.equal(r.ok[1].apelido,'Ana');assert.equal(r.ok[0].celular,'5511987654321');
 assert.deepEqual(JSON.parse(JSON.stringify(r.erros.map(e=>e.motivo))),['E-mail inválido','E-mail repetido na lista','Celular inválido (use DDD + número)']);
});

let org,turma;
test('só o Coonto cadastra empresa; o gestor cria turma e lista; outra pessoa não vê nada',async()=>{
 await assert.rejects(()=>corp.cadastrarEmpresa('intruso',{empresa:'Acme',gestorNome:'Gi',gestorEmail:'gi@acme.test'}));
 org=await corp.cadastrarEmpresa('adm',{empresa:'Acme',segmento:'Metalurgia',gestorNome:'Gisele RH',gestorEmail:'GI@acme.test',gestorCelular:'11955554444'});
 const gestor=(await query("SELECT id FROM users WHERE email='gi@acme.test'")).rows[0].id;
 assert.equal((await corp.empresasDoGestor(gestor)).length,1);
 assert.equal((await corp.empresasDoGestor('intruso')).length,0);
 await assert.rejects(()=>corp.criarTurma('intruso',org,'Turma X','2027-01-15'));
 turma=await corp.criarTurma(gestor,org,'Liderança 2027','2027-01-15');
 const lista=corp.lerParticipantes('Roberto Almeida;Beto;beto@acme.test;11987654321\nAna Souza;Ana;ana@acme.test;11912345678\nCarla Dias;Carla;carla@acme.test;11911112222');
 assert.equal(await corp.incluirParticipantes(gestor,turma,lista.ok),3);
 assert.equal(await corp.incluirParticipantes(gestor,turma,lista.ok.slice(0,1)),1,'incluir de novo não duplica');
 assert.equal(await corp.corrida('intruso',turma),null);
 const c=await corp.corrida(gestor,turma);assert.equal(c.linhas.length,3);assert.ok(c.linhas.every(l=>l.etapa==='lista'));
});

test('convites, abertura, aceite e decisões movem a corrida; lembrete respeita 20 horas',async()=>{
 const gestor=(await query("SELECT id FROM users WHERE email='gi@acme.test'")).rows[0].id;
 const r=await corp.enviarConvites(gestor,turma);assert.equal(r.enviados,3);
 assert.equal(enviados.filter(e=>e.canal==='email').length,3);assert.equal(enviados.filter(e=>e.canal==='sms').length,3);
 const link=enviados.find(e=>e.to==='beto@acme.test').t.match(/https:\/\/corporate\.test\/convite\/([\w-]+)/)[1];
 const aberto=await corp.abrirConvite(link);assert.equal(aberto.nickname,'Beto');assert.equal(aberto.empresa,'Acme');
 assert.equal(await corp.abrirConvite('token-que-nao-existe-1234567'),null);
 const beto=aberto.user_id;
 assert.equal(await corp.aceitar(beto,turma,{discorda:4,confia:9,espera:'2'}),true);
 const sa=(await query('SELECT self_assessment FROM corporate_participants WHERE user_id=$1',[beto])).rows[0].self_assessment;
 assert.deepEqual(sa,{discorda:4,espera:2},'valor fora de 1 a 5 é descartado');
 await query("INSERT INTO reading_events(user_id,work,kind,decision) VALUES($1,'completo','decisao','d1'),($1,'completo','decisao','d2'),($1,'completo','decisao','d2')",[beto]);
 let c=await corp.corrida(gestor,turma);
 const lb=c.linhas.find(l=>l.userId===beto);assert.equal(lb.etapa,'obra');assert.equal(lb.decisoes,2);
 assert.equal(c.linhas[c.linhas.length-1].userId,beto,'quem está mais atrás aparece primeiro');
 assert.equal(lb.podeLembrar,false,'convite acabou de sair');
 await query("UPDATE corporate_messages SET created_at=NOW()-INTERVAL '21 hours'");
 c=await corp.corrida(gestor,turma);assert.equal(c.linhas.find(l=>l.userId===beto).podeLembrar,true);
 const ana=c.linhas.find(l=>l.apelido==='Ana').userId;
 assert.equal((await corp.lembrar(gestor,turma,ana)).ok,true);
 assert.equal((await corp.lembrar(gestor,turma,ana)).ok,false,'segundo lembrete no mesmo dia é recusado');
 assert.equal(await corp.abrirConvite(link)!==null,true,'link do Beto segue valendo');
 await assert.rejects(()=>corp.lembrar('intruso',turma,ana));
});

test('falha de SMS não impede o e-mail e fica registrada',async()=>{
 const gestor=(await query("SELECT id FROM users WHERE email='gi@acme.test'")).rows[0].id;
 await corp.incluirParticipantes(gestor,turma,corp.lerParticipantes('Davi Lima;Davi;davi@acme.test;11933334444').ok);
 falharSms=true;const r=await corp.enviarConvites(gestor,turma);falharSms=false;
 assert.equal(r.enviados,1);
 const st=(await query("SELECT channel,status FROM corporate_messages m JOIN users u ON u.id=m.user_id WHERE u.email='davi@acme.test' ORDER BY channel")).rows;
 assert.deepEqual(st.map(s=>s.channel+':'+s.status),['email:sent','sms:failed']);
});
