import {NCEngine, AreaCode, DirectChannel, BaseChannel, MessageHandler, SendTextMessageParams, ChannelType} from '@nexconn/chat';
const $=s=>document.querySelector(s);
const staff=location.pathname==='/agent';
const status=$('#status'), thread=$('#thread'), compose=$('#compose'), input=$('#compose input'), list=$('select'), start=$('#start'), access=$('#access');
let ar=false, session, target, initialized=false, generation=0;
const peers=new Map(), seen=new Set();
const visitor=id=>/^web[a-f0-9]{32}$/.test(id);
const text=(en,arabic)=>ar?arabic:en;
function language(lang){
  ar=!staff && lang==='ar';
  document.documentElement.lang=ar?'ar':'en';
  document.documentElement.dir=ar?'rtl':'ltr';
  input.placeholder=text('Type a message','اكتب رسالة');
  input.setAttribute('aria-label',input.placeholder);
  compose.querySelector('button').textContent=text('Send','إرسال');
  start.textContent=text('Start chat','ابدأ المحادثة');
  if(!session&&!staff) {
    thread.textContent='';
    bubble(text('Hello! How can we help you today?','مرحباً! كيف يمكننا مساعدتك اليوم؟'));
    status.textContent=text('Nexconn processes this conversation in Singapore. Please avoid sharing passwords or payment details.','تُعالَج المحادثة عبر Nexconn في سنغافورة. تجنّب مشاركة كلمات المرور أو بيانات الدفع.');
  }
}
function bubble(body,mine=false){
  const p=document.createElement('p');
  p.textContent=body;
  if(mine)p.className='mine';
  thread.append(p);thread.scrollTop=thread.scrollHeight;
}
function render(m){
  if(m.channelIdentifier?.channelId!==target || ![target,session.userId].includes(m.senderUserId) || typeof m.content?.text!=='string')return;
  if(m.messageId && seen.has(m.messageId))return;
  if(m.messageId)seen.add(m.messageId);
  bubble(m.content.text,m.senderUserId===session.userId);
}
function add(id){
  if(!visitor(id)||peers.has(id))return;
  const option=new Option('Visitor '+id.slice(-8),id);
  peers.set(id,option);list.add(option);
}
async function open(id){
  const version=++generation;
  target=id;input.value='';thread.textContent='';seen.clear();compose.hidden=!target;
  if(!id){status.textContent='Waiting for website visitors.';return}
  if(staff){list.value=id;peers.get(id).textContent='Visitor '+id.slice(-8)}
  status.textContent='';
  const query=BaseChannel.createMessagesQuery({channelIdentifier:new DirectChannel(id).identifier,startTime:Date.now(),pageSize:50,isAscending:false});
  try{
    const result=await query.loadNextPage();
    if(version!==generation)return;
    if(result.code!==0)throw Error();
    const items=result.data?.data??result.data??[];
    items.slice().sort((a,b)=>a.sentTime-b.sentTime).forEach(render);
    if(!thread.childElementCount&&!staff)bubble(text('Hello! How can we help you today?','مرحباً! كيف يمكننا مساعدتك اليوم؟'));
  }catch{if(version===generation)status.textContent=text('Earlier messages unavailable.','الرسائل السابقة غير متاحة.')}
}
async function refresh(){
  try{
    const result=await BaseChannel.createChannelsQuery({pageSize:50,channelTypes:[ChannelType.DIRECT]}).loadNextPage();
    if(result.code!==0)throw Error();
    for(const item of result.data?.data??result.data??[])add(item.identifier.channelId);
    if(!target)await open(list.value);
  }catch{status.textContent='Could not load the inbox. Select Refresh to retry.'}
}
function incoming({messages}){
  for(const m of messages){
    if(m.channelIdentifier?.channelType!==ChannelType.DIRECT)continue;
    const id=m.channelIdentifier.channelId;
    if(staff&&visitor(id)){
      add(id);
      if(!target)void open(id);
      if(target!==id)peers.get(id).textContent='● Visitor '+id.slice(-8);
    }
    if(target===id)render(m);
  }
}
async function connect(e){
  e.preventDefault();
  const button=staff?access.querySelector('button'):start;
  button.disabled=true;
  status.textContent=text('Connecting…','جارٍ الاتصال…');
  try{
    let key=staff?access.querySelector('input').value:'';
    if(!staff)try{key=sessionStorage.getItem('webSupport')||''}catch{}
    const headers={'X-Website-Chat':'1'};
    if(key)headers.Authorization='Bearer '+key;
    const response=await fetch(staff?'/agent-session':'/session',{method:'POST',headers,signal:AbortSignal.timeout(18000)});
    if(!response.ok){
      if(response.status===401&&!staff)try{sessionStorage.removeItem('webSupport')}catch{}
      throw Error();
    }
    session=await response.json();
    if(!staff)try{sessionStorage.setItem('webSupport',session.session)}catch{}
    if(!initialized){
      NCEngine.initialize({appKey:session.appKey,areaCode:AreaCode.SG});
      initialized=true;
      NCEngine.addMessageHandler('web',new MessageHandler({onMessageReceived:incoming}));
    }
    const result=await NCEngine.connect({token:session.token});
    if(result.code!==0||result.data?.userId!==session.userId)throw Error();
    access.reset();access.hidden=start.hidden=true;
    if(staff){$('#tools').hidden=false;await refresh()}else await open(session.agent);
  }catch{
    status.textContent=staff?'Unable to connect. Check your password or try again later.':text('Unable to connect. Retry or use WhatsApp.','تعذّر الاتصال. حاول مجدداً أو استخدم واتساب.');
  }finally{button.disabled=false}
}
compose.onsubmit=async e=>{
  e.preventDefault();
  const body=input.value.trim(),id=target,button=compose.querySelector('button');
  if(!body||!id||button.disabled)return;
  button.disabled=input.disabled=list.disabled=true;
  try{
    const result=await new DirectChannel(id).sendMessage(new SendTextMessageParams({text:body}));
    if(result.code!==0)throw Error();
    if(target===id){
      if(result.data?.messageId)render(result.data);else bubble(body,true);
      input.value='';status.textContent='';
    }
  }catch{status.textContent=text('Message could not be sent. Try again.','تعذّر إرسال الرسالة. حاول مجدداً.')}
  finally{button.disabled=input.disabled=list.disabled=false;input.focus()}
};
list.onchange=()=>open(list.value);
$('#refresh').onclick=refresh;
$('#exit').onclick=async()=>{try{await NCEngine.disconnect(true)}finally{location.reload()}};
access.onsubmit=start.onclick=connect;
access.hidden=$('h1').hidden=!staff;start.hidden=staff;
language(new URLSearchParams(location.search).get('lang'));
if(!staff){
  window.addEventListener('message',e=>{if(e.source===parent&&['ar','en'].includes(e.data?.lang))language(e.data.lang)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')parent.postMessage('close-chat','*')});
}
