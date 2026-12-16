import {createHash, randomBytes, timingSafeEqual, createHmac} from 'node:crypto';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const BASE_URL = 'https://api.sg-light-api.com';
export function makeHeaders(appKey, appSecret, nonce = randomBytes(9).toString('hex'), timestamp = String(Date.now())) {
  return {
    'App-Key': appKey, Nonce: nonce, Timestamp: timestamp,
    Signature: createHash('sha1').update(appSecret + nonce + timestamp).digest('hex'),
    'Content-Type': 'application/json'
  };
}

export async function issueToken({appKey, appSecret, userId, name, fetchImpl = fetch}) {
  const response = await fetchImpl(BASE_URL + '/v4/auth/access-token/issue', {
    method: 'POST',
    headers: makeHeaders(appKey, appSecret),
    body: JSON.stringify({ userId, name }),
    signal: AbortSignal.timeout(10000)
  });
  const data = await response.json();
  if (!response.ok || data.code !== 0 || data.result?.userId !== userId ||
      typeof data.result?.accessToken !== 'string' || !data.result.accessToken) {
    throw new Error('Token issue failed');
  }
  return data.result.accessToken;
}

const digest = s => createHash('sha256').update(s).digest();
export function websiteServer(env, fetchImpl=fetch) {
  const {NEXCONN_APP_KEY:appKey, NEXCONN_APP_SECRET:appSecret, WEBSITE_AGENT_PASSWORD:password} = env;
  const local = !env.WEBSITE_CHAT_ORIGIN;
  const origin = env.WEBSITE_CHAT_ORIGIN || 'http://127.0.0.1:4179';
  if (!appKey || !appSecret || !password || password.length < 20) throw Error('Set the Nexconn keys and a separate agent password of at least 20 characters.');
  if (!local && (new URL(origin).origin !== origin || !origin.startsWith('https://'))) throw Error('Use an HTTPS chat origin without a trailing slash.');
  const sign = s => createHmac('sha256',appSecret).update('website-v1:'+origin+':'+s).digest('hex');
  const agent = 'support'+sign('inbox').slice(0,32);
  const requests = new Map();
  function allowed(key,limit) {
    const now = Date.now();
    if(requests.size>5000) for (const [k,v] of requests) if(v.until<now) requests.delete(k);
    let row=requests.get(key);
    if(!row || row.until<now) {
      row={until:now+60000,count:0};
      requests.set(key,row);
    }
    return ++row.count<=limit;
  }
  let registered;
  const issue = (userId,name) => issueToken({appKey,appSecret,userId,name,fetchImpl});
  return createServer(async(req,res)=>{
    const reply=(code,data,type='application/json')=>{
      res.writeHead(code,{'Content-Type':type});
      res.end(type==='application/json'?JSON.stringify(data):data);
    };
    res.setHeader('Cache-Control','no-store');
    res.setHeader('Referrer-Policy','no-referrer');
    res.setHeader('X-Content-Type-Options','nosniff');
    try {
      const path=new URL(req.url,origin).pathname;
      const agentPage=path==='/agent';
      res.setHeader('Content-Security-Policy',"frame-ancestors "+(agentPage?"'none'":local?"'self'":"https://alhudahuda.com https://www.alhudahuda.com")+"; object-src 'none'; base-uri 'none'; form-action 'none'");
      if(local && req.headers.host!=='127.0.0.1:4179')return reply(403,{});
      if(req.method==='GET'){
        const assets=new Map([['/widget',['chat.html','text/html']],['/agent',['chat.html','text/html']],['/bundle.js',['dist/client.js','text/javascript']],['/chat.css',['chat.css','text/css']]]);
        if(local) for(const f of ['index.html','app.js','styles.css','website-support.js','website-support.css'])assets.set(f==='index.html'?'/':'/'+f,['../'+f,f.endsWith('js')?'text/javascript':f.endsWith('css')?'text/css':'text/html']);
        if(local && /^\/assets\/[a-z0-9_-]+\.(png|webp|jpg|svg|ttf)$/i.test(path)) assets.set(path,['..'+path,'image/'+path.split('.').pop()]);
        if(path==='/health')return reply(200,{ready:true});
        const file=assets.get(path);
        if(!file)return reply(404,{});
        return reply(200,await readFile(new URL(file[0],import.meta.url)),file[1]+'; charset=utf-8');
      }
      if(req.method!=='POST'||!['/session','/agent-session'].includes(path)) return reply(404,{});
      if(req.headers.origin!==origin || req.headers['x-website-chat']!=='1')return reply(403,{});
      const staff=path==='/agent-session';
      const ip=local?req.socket.remoteAddress:(req.headers['x-forwarded-for']||'').split(',').pop().trim()||req.socket.remoteAddress;
      if(!allowed(path+ip,staff?6:12)||!allowed('global',100))return reply(429,{});
      let userId,session;
      const bearer=req.headers.authorization || '';
      if(staff){
        if(!timingSafeEqual(digest(bearer),digest('Bearer '+password)))return reply(401,{});
        userId=agent;
      }else{
        if(bearer){
          const match=/^Bearer (web[a-f0-9]{32})\.(\d{13})\.([a-f0-9]{64})$/.exec(bearer);
          if(!match || Number(match[2])<Date.now() || sign(match[1]+'.'+match[2])!==match[3])return reply(401,{});
          userId=match[1];session=bearer.slice(7);
        }else{
          userId='web'+randomBytes(16).toString('hex');
          const id=userId+'.'+(Date.now()+86400000);
          session=id+'.'+sign(id);
        }
        registered ??= issue(agent,'alhudahuda Support').then(()=>true).catch(err=>{registered=null;throw err});
        await registered;
      }
      const token=await issue(userId,staff?'alhudahuda Support':'Website visitor');
      return reply(200,{appKey,token,userId,agent,session});
    }catch{return reply(req.method==='GET'?404:502,{});}
  });
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url){
  try{process.loadEnvFile('.env.local')}catch(e){if(e.code!=='ENOENT')throw e}
  const local=!process.env.WEBSITE_CHAT_ORIGIN;
  if(local&&!process.env.WEBSITE_AGENT_PASSWORD){
    process.env.WEBSITE_AGENT_PASSWORD=randomBytes(24).toString('base64url');
    console.log('Private local agent password (do not share):',process.env.WEBSITE_AGENT_PASSWORD);
  }
  websiteServer(process.env).listen(local?4179:Number(process.env.PORT||8080),local?'127.0.0.1':'0.0.0.0',()=>console.log(local?'Website http://127.0.0.1:4179/ | Support http://127.0.0.1:4179/agent':'Website support service ready'));
}
