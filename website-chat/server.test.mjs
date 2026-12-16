import test from 'node:test';
import assert from 'node:assert/strict';
import {websiteServer} from './server.mjs';
const env={NEXCONN_APP_KEY:'test',NEXCONN_APP_SECRET:'private',WEBSITE_AGENT_PASSWORD:'synthetic-password-test'};
const server=websiteServer(env,async(_,opts)=>{
  const {userId}=JSON.parse(opts.body);
  return Response.json({code:0,result:{userId,accessToken:'fake'+userId}});
});
const origin='http://127.0.0.1:4179';
const post=(path,credential='',source=origin)=>fetch(origin+path,{method:'POST',headers:{Origin:source,'X-Website-Chat':'1',Authorization:credential?'Bearer '+credential:''}});
test.before(()=>new Promise(resolve=>server.listen(4179,'127.0.0.1',resolve)));
test.after(()=>server.close());
test('unique guests and signed session resumption',async()=>{
 const a=await (await post('/session')).json(),b=await (await post('/session')).json();
 assert.match(a.userId,/^web[a-f0-9]{32}$/);
 assert.notEqual(a.userId,b.userId);
 assert.equal(a.agent,b.agent);
 assert.equal((await (await post('/session',a.session)).json()).userId,a.userId);
 assert.equal((await post('/session',a.session+'x')).status,401);
 assert.ok(!JSON.stringify(a).includes('private'));
});
test('protect support identity',async()=>{
 assert.equal((await post('/agent-session')).status,401);
 assert.equal((await post('/agent-session','invalid')).status,401);
 const agent=await (await post('/agent-session',env.WEBSITE_AGENT_PASSWORD)).json();
 assert.match(agent.userId,/^support/);
 assert.equal(agent.userId,(await (await post('/session')).json()).agent);
});
test('reject foreign POST and secret file requests',async()=>{
 assert.equal((await post('/session','','https://example.org')).status,403);
 for(const path of ['/.env.local','/server.mjs','/website-chat/.env.local'])assert.equal((await fetch(origin+path)).status,404);
});
test('enforce guest throttling',async()=>{
 let res;for(let i=0;i<13;i++)res=await post('/session');
 assert.equal(res.status,429);
});
