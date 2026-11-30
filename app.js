const SB_URL='https://quiwqzxjltpyhcyccnsy.supabase.co',SB_KEY='sb_publishable_rtOGQipNhAERm5RPAw09uA_J8RMcpgB';
const boot=location.hash+location.search;
function ageFromDate(value){if(!value)return null;const d=new Date(value+'T12:00:00');if(Number.isNaN(d.getTime())||d>new Date())return null;const now=new Date();let age=now.getFullYear()-d.getFullYear();if(now.getMonth()<d.getMonth()||(now.getMonth()===d.getMonth()&&now.getDate()<d.getDate()))age--;return age>=0&&age<=120?age+' años':null}
const $=id=>document.getElementById(id);
// JOGA hero: free-to-use Pexels photos, chosen for street football, silhouettes and backlight.
const heroPhotos=[
 'https://images.pexels.com/photos/28587098/pexels-photo-28587098.jpeg?auto=compress&cs=tinysrgb&w=1200',
 'https://images.pexels.com/photos/17580155/pexels-photo-17580155.jpeg?auto=compress&cs=tinysrgb&w=1200',
 'https://images.pexels.com/photos/15207755/pexels-photo-15207755.jpeg?auto=compress&cs=tinysrgb&w=1200',
 'https://images.pexels.com/photos/4266913/pexels-photo-4266913.jpeg?auto=compress&cs=tinysrgb&w=1200',
 'https://images.pexels.com/photos/29538187/pexels-photo-29538187.jpeg?auto=compress&cs=tinysrgb&w=1200',
 'https://images.pexels.com/photos/37088929/pexels-photo-37088929.jpeg?auto=compress&cs=tinysrgb&w=1200'
];
const heroPhotoCredits=['Foto: Jean Gc / Pexels','Foto: Daniil Kondrashin / Pexels','Foto: Collab Media / Pexels','Foto: Karl Groendal / Pexels','Foto: Amine Mayoufi / Pexels','Foto: Zak Mogel / Pexels'];

const legends=[
 {n:'Primer paso',s:'Ambición',q:'«No naciste para mirar cómo otros hacen historia.»',by:heroPhotoCredits[0],cr:'',t:'#00c853'},
 {n:'Creé',s:'Orígenes',q:'«Mientras haya una pelota, siempre habrá una razón para creer.»',by:heroPhotoCredits[1],cr:'',t:'#ffb347'},
 {n:'Dejalo todo',s:'Determinación',q:'«Jugá cada partido como si fuera el que te va a cambiar la vida.»',by:heroPhotoCredits[2],cr:'',t:'#ff7a45'},
 {n:'Seguí',s:'Resistencia',q:'«No viniste hasta acá para dejar de creer ahora.»',by:heroPhotoCredits[3],cr:'',t:'#74b9e8'},
 {n:'Recordá',s:'Disciplina',q:'«Cuando todo te diga que pares, recordá por qué empezaste.»',by:heroPhotoCredits[4],cr:'',t:'#7be0a0'},
 {n:'Lo mejor',s:'Futuro',q:'«Tu historia todavía no llegó a la mejor parte.»',by:heroPhotoCredits[5],cr:'',t:'#00c853'}
];
const ball=(x,y,r)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#f2f3ef"/><path d="M0 ${-r*.38}l${r*.36} ${r*.27}-${r*.14} ${r*.43}h-${r*.44}l-${r*.14}-${r*.43}z" fill="#101110"/><path d="M0 ${-r*.38}V${-r}M${r*.36} ${-r*.11}L${r*.95} ${-r*.31}M${r*.22} ${r*.32}L${r*.58} ${r*.8}M-${r*.22} ${r*.32}L-${r*.58} ${r*.8}M-${r*.36} ${-r*.11}L-${r*.95} ${-r*.31}" stroke="#101110" stroke-width="${r*.05}" fill="none"/><circle r="${r}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/></g>`;
const man=(x,y,k,r=0,extra='')=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})" fill="#080a07"><circle cy="-70" r="13"/><path d="M-16 -54h32l8 52-12 4-6 62h-12l-4-48-4 48h-12l-6-62-12-4z"/>${extra}</g>`;
const sit=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="#080a07"><circle cx="8" cy="-36" r="13"/><path d="M-30 0c0-34 12-48 28-48s26 14 26 48z"/><path d="M-34 0h66v12h-66z"/></g>`;
const lights=()=>[70,150,250,330].map(x=>`<path d="M${x} 0l-34 330h68z" fill="#fff" opacity=".07"/><rect x="${x-18}" y="10" width="36" height="12" rx="3" fill="#fff" opacity=".55"/>`).join('');
const arch='M105 470V250c0-72 42-112 95-112s95 40 95 112v220z';
const scene=(l,i)=>{
 const c=l.t;
 const sc=[
  `<path d="M0 470V200C0 80 120 20 200 20s200 60 200 180v270z" fill="#07080a"/><path d="${arch}" fill="${c}" opacity=".85"/><path d="${arch}" fill="url(#w${i})"/>`+man(200,368,1.6),
  `<circle cx="270" cy="250" r="92" fill="${c}" opacity=".9"/><rect y="330" width="400" height="140" fill="#17120a"/><path d="M55 330V245M150 330V245M55 245h95" stroke="#ece6d3" stroke-width="5" fill="none"/>`+ball(245,376,26)+man(305,336,.75),
  `<g stroke="#fff" stroke-opacity=".12" stroke-width="3">${Array.from({length:9},(_,k)=>`<path d="M-20 ${40+k*46}L420 ${k*46}"/>`).join('')}</g>`+[[300,372,9],[322,346,6],[282,392,7],[335,380,5],[262,400,6]].map(m=>`<circle cx="${m[0]}" cy="${m[1]}" r="${m[2]}" fill="#6a5238"/>`).join('')+ball(270,310,48)+man(130,372,1.5,14),
  [60,120,180,240,300,360].map(x=>`<circle cx="${x}" cy="240" r="5" fill="#fff" opacity=".7"/>`).join('')+`<rect y="262" width="400" height="208" fill="#0c100b"/><path d="M0 330h400" stroke="${c}" stroke-opacity=".35" stroke-width="3"/>`+sit(150,410,2.2)+ball(300,420,26),
  lights()+`<rect y="330" width="400" height="140" fill="#0c100b"/><path d="M110 440Q200 330 215 322" stroke="${c}" stroke-width="3" stroke-dasharray="8 8" fill="none"/>`+ball(220,320,30)+man(110,432,.9),
  lights()+`<rect x="30" y="250" width="340" height="64" fill="${c}" opacity=".7"/><rect y="310" width="400" height="160" fill="#07080a"/>`+man(200,450,1.5,0,'<circle cx="-24" cy="-22" r="10" fill="#f2f3ef"/>')
 ][i];
 return `<div class="ph"><svg viewBox="0 0 400 470" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".42"/><stop offset="1" stop-color="#101110"/></linearGradient><radialGradient id="w${i}" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="400" height="470" fill="url(#g${i})"/>${sc}</svg><img src="${heroPhotos[i]}" alt="" loading="eager" decoding="async" onerror="this.remove();this.previousElementSibling.style.opacity=1"></div>`};
$('phs').innerHTML=legends.map(scene).join('');
$('dots').innerHTML=legends.map((l,i)=>`<button aria-label="${l.n}" onclick="show(${i})"></button>`).join('');
let cur=0,tm;
function show(i){
 cur=(i+legends.length)%legends.length;const l=legends[cur];
 document.querySelectorAll('.ph').forEach((p,k)=>p.classList.toggle('on',k===cur));
 document.querySelectorAll('#dots button').forEach((d,k)=>d.classList.toggle('on',k===cur));
 const t=document.querySelectorAll('#sub,#nm,#q,#by');t.forEach(e=>e.style.opacity=0);
 setTimeout(()=>{$('sub').textContent=l.s;$('nm').textContent=l.n;$('q').textContent=l.q;$('by').textContent=l.by;$('cr').textContent=l.cr;t.forEach(e=>{e.style.transition='opacity .4s';e.style.opacity=1})},180);
 clearTimeout(tm);tm=setTimeout(()=>show(cur+1),6500);
}
let x0=null;const h=$('hero');
h.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
h.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)show(cur+(d<0?1:-1));x0=null});

$('alogo').src=document.querySelector('.logo img').src;
const REDIR=location.origin+location.pathname;
const sb=window.supabase?window.supabase.createClient(SB_URL,SB_KEY):null;
let P=null,S=null,recovering=/type=recovery/.test(boot),entering=false,enteringUserId=null;
window.jogaAuthBridge={getClient:()=>sb,getSession:()=>S,openAuth:(form)=>openAuth(form||'f-login'),toast:(message)=>toast(message)};
const publishJogaAuth=()=>window.dispatchEvent(new CustomEvent('joga:auth',{detail:{client:sb,session:S}}));
let tt;function toast(m,ms){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),ms||3200)}
const profileSaveError=e=>{const m=String((e&&(e.message||e.error_description))||'');
 if(/username_change_limit/.test(m))return 'Solo podés cambiar tu usuario una vez cada 30 días.';
 if(/username_reserved/.test(m))return 'Ese nombre de usuario no está permitido.';
 if(e&&(e.code==='23505'||/duplicate key/i.test(m)))return 'Ese usuario ya está en uso.';
 if(/profile_update_no_row/.test(m))return 'No se pudo actualizar tu perfil. Cerrá sesión y volvé a entrar.';
 if(/profile_details_update_no_row/.test(m))return 'No se encontró tu ficha de datos. No se guardaron los cambios de edad, posición, club o descripción.';
 if(/details_bio_len|char_length/i.test(m))return 'La descripción supera el límite permitido.';
 if(/details_position_len/i.test(m))return 'La posición supera el límite permitido.';
 if(/details_club_len/i.test(m))return 'El club supera el límite permitido.';
 if(/permission|policy|row-level security|rls/i.test(m))return 'La base de datos rechazó el guardado por permisos. Revisá tu sesión e intentá otra vez.';
 if(/Failed to fetch|NetworkError|network/i.test(m))return 'No hay conexión. Revisá tu internet.';
 return 'No se pudo guardar el perfil. Revisá tu conexión y probá nuevamente.'};
const msg=e=>{const m=(e&&(e.message||e.error_description))||'';
 if(/over_email_send_rate_limit|rate limit/i.test(m)||(e&&e.status===429))return 'Se enviaron demasiados mails. Probá de nuevo en un rato.';
 if(/Invalid login credentials/i.test(m))return 'Email o contraseña incorrectos.';
 if(/Email not confirmed/i.test(m))return 'Todavía no confirmaste tu email. Revisá tu bandeja de entrada.';
 if(/already registered/i.test(m))return 'Ese email ya está registrado.';
 if(/saving new user/i.test(m))return 'No pudimos crear la cuenta. Revisá que el usuario esté libre y sea válido, y que cumplas la edad mínima.';
 if(/username_change_limit/.test(m))return 'Solo podés cambiar el usuario una vez cada 30 días.';
 if(/username_reserved/.test(m))return 'Ese nombre de usuario no está permitido.';
 if(e&&(e.code==='23505'||/duplicate key/i.test(m)))return 'Ese usuario ya está en uso.';
 if(/should be at least|weak/i.test(m))return 'La contraseña es muy débil. Usá al menos 8 caracteres.';
 if(/Failed to fetch|NetworkError|network/i.test(m))return 'No hay conexión. Revisá tu internet.';
 return 'Algo salió mal. Probá de nuevo.'};
const forms=[...document.querySelectorAll('.af')];
function showForm(id){forms.forEach(f=>f.classList.toggle('on',f.id===id));const f=$(id).querySelector('.err');if(f){f.textContent='';f.classList.remove('ok')}$('auth').scrollTo(0,0)}
function openAuth(id){$('auth').classList.add('on');showForm(id)}
document.querySelectorAll('[data-go]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();showForm(a.dataset.go)}));
const setErr=(f,t,ok)=>{const e=f.querySelector('.err');e.textContent=t;e.classList.toggle('ok',!!ok)};
const busy=(f,on)=>f.querySelectorAll('button').forEach(b=>b.disabled=on);
function bind(id,fn){const f=$(id);f.addEventListener('submit',async e=>{e.preventDefault();if(!sb){setErr(f,'No se pudo cargar la conexión. Revisá tu internet y recargá.');return}setErr(f,'');busy(f,true);try{await fn(f)}catch(x){setErr(f,msg(x))}busy(f,false)})}
const argentinaTodayParts=()=>new Intl.DateTimeFormat('en-US',{timeZone:'America/Argentina/Buenos_Aires',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).reduce((o,p)=>(o[p.type]=p.value,o),{});
const age=d=>{
 const [y,m,day]=String(d||'').split('-').map(Number);
 const check=new Date(Date.UTC(y,m-1,day));
 if(!Number.isInteger(y)||!Number.isInteger(m)||!Number.isInteger(day)||check.getUTCFullYear()!==y||check.getUTCMonth()!==m-1||check.getUTCDate()!==day)return -1;
 const t=argentinaTodayParts();let a=Number(t.year)-y;
 if(Number(t.month)<m||(Number(t.month)===m&&Number(t.day)<day))a--;
 return a
};
const birthLimit=argentinaTodayParts();$('r-bd').min='1900-01-01';$('r-bd').max=String(Number(birthLimit.year)-13).padStart(4,'0')+'-'+birthLimit.month+'-'+birthLimit.day;
let lastEmail='';
bind('f-login',async f=>{const email=$('l-em').value.trim(),password=$('l-pw').value;if(!email||!password)return setErr(f,'Completá email y contraseña.');
 const{error}=await sb.auth.signInWithPassword({email,password});if(error){lastEmail=email;throw error}});
bind('f-reg',async f=>{const email=$('r-em').value.trim(),password=$('r-pw').value,un=$('r-un').value.trim().toLowerCase(),dn=$('r-dn').value.trim(),bd=$('r-bd').value;
 if(!/^\S+@\S+\.\S+$/.test(email))return setErr(f,'Ingresá un email válido.');
 if(password.length<8)return setErr(f,'La contraseña debe tener al menos 8 caracteres.');
 if(!/^[a-z0-9_]{3,20}$/.test(un))return setErr(f,'El usuario debe tener de 3 a 20 caracteres: minúsculas, números o guion bajo.');
 if(dn.length<1||dn.length>40)return setErr(f,'Escribí tu nombre visible (hasta 40 caracteres).');
 if(!bd)return setErr(f,'Ingresá tu fecha de nacimiento.');
 if(age(bd)<13)return setErr(f,'Tenés que tener al menos 13 años para usar JOGA.');
 const{data,error}=await sb.auth.signUp({email,password,options:{emailRedirectTo:REDIR,data:{username:un,display_name:dn,birth_date:bd}}});
 if(error)throw error;
 if(data.user&&data.user.identities&&data.user.identities.length===0)return setErr(f,'Ese email ya está registrado. Probá entrar.');
 if(!data.session){lastEmail=email;$('n-txt').textContent='Te mandamos un mail a '+email+'. Ojo: lo envía Supabase, el servicio que usamos para las cuentas de JOGA, así que va a decir “Supabase” y no “JOGA”. Buscalo también en spam. Tocá el link para confirmar y después entrá.';showForm('f-notice')}});
bind('f-notice',async f=>{if(!lastEmail)return showForm('f-login');const{error}=await sb.auth.resend({type:'signup',email:lastEmail,options:{emailRedirectTo:REDIR}});if(error)throw error;setErr(f,'Listo, te lo reenviamos.',1)});
bind('f-forgot',async f=>{const email=$('f-em').value.trim();if(!email)return setErr(f,'Ingresá tu email.');
 const{error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:REDIR});if(error)throw error;setErr(f,'Si ese email tiene cuenta, te mandamos el link. Lo envía Supabase, nuestro servicio de cuentas, así que va a decir “Supabase”. Buscalo también en spam.',1)});
bind('f-reset',async f=>{const a=$('x-pw').value,b=$('x-pw2').value;if(a.length<8)return setErr(f,'Usá al menos 8 caracteres.');if(a!==b)return setErr(f,'Las contraseñas no coinciden.');
 const{error}=await sb.auth.updateUser({password:a});if(error)throw error;recovering=false;toast('Contraseña actualizada.');const{data}=await sb.auth.getSession();if(data.session)enter(data.session)});
const safeText=x=>String(x||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const homeDate=d=>new Intl.DateTimeFormat('es-AR',{timeZone:'America/Argentina/Buenos_Aires',weekday:'short',day:'numeric',month:'short'}).format(new Date(d+'T12:00:00-03:00'));
const homeTips=[['Levantá la cabeza','Antes de recibir, mirá dónde están tus compañeros. Un segundo de anticipación te cambia la jugada.'],['Jugá simple','Un pase rápido puede romper más líneas que diez gambetas.'],['Hablá en la cancha','Avisá, pedí la pelota y alentá. La comunicación también juega.'],['Perdés y volvés','La primera reacción después de perder la pelota importa: recuperá posición y ayudá.'],['Perfil abierto','Orientá el cuerpo antes de recibir para tener más opciones de pase.'],['Compartí la cancha','Un buen partido se disfruta más cuando todos participan.']];
const tipParts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Argentina/Buenos_Aires',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).reduce((o,p)=>(o[p.type]=p.value,o),{});const tipKey=tipParts.year+tipParts.month+tipParts.day;const todayTip=homeTips[Number(tipKey)%homeTips.length];if($('home-tip-text')){$('home-tip-title').textContent=todayTip[0];$('home-tip-text').textContent=todayTip[1]}
const initial=p=>(p.display_name||'?').trim().charAt(0).toUpperCase();
const avUrl=p=>p.avatar_path?sb.storage.from('avatars').getPublicUrl(p.avatar_path).data.publicUrl+'?v='+encodeURIComponent(p.updated_at||p.avatar_path):'';
const one=x=>Array.isArray(x)?x[0]:x;
function setAv(el,p){const u=avUrl(p);el.style.backgroundImage=u?'url("'+u+'")':'';el.textContent=u?'':initial(p)}
function withTimeout(task,ms,label){
 return new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(new Error((label||'La operación')+' tardó demasiado.')),ms);
  Promise.resolve(task).then(value=>{clearTimeout(timer);resolve(value)},error=>{clearTimeout(timer);reject(error)});
 });
}
function createFallbackProfile(session){
 const user=session&&session.user?session.user:{},meta=user.user_metadata||{};
 const email=String(user.email||''),emailName=(email.split('@')[0]||'').replace(/[^a-z0-9_]/gi,'').slice(0,20);
 return {id:user.id,username:String(meta.username||emailName||'jugador').toLowerCase(),display_name:String(meta.display_name||emailName||'Jugador JOGA'),avatar_path:null,updated_at:null,visibility:'public',d:{},plan:'free',_profileFallback:true};
}
function setProfileStatus(message,retry=false){
 const box=$('profile-load-state'),copy=$('profile-load-message'),button=$('profile-retry');
 if(!box||!copy||!button)return;
 copy.textContent=message||'';box.hidden=!message;button.hidden=!retry;
}
async function loadProfile(){
 if(!sb||!S||!S.user||!S.user.id)throw new Error('No hay una sesión activa.');
 const userId=S.user.id;
 const result=await withTimeout(sb.from('profiles').select('*').eq('id',userId).maybeSingle(),12000,'La carga de tu ficha');
 if(result.error)throw result.error;
 if(!result.data)throw new Error('No encontramos tu ficha de jugador.');
 if(!S||S.user.id!==userId)throw new Error('La sesión cambió durante la carga.');
 P={...result.data,d:{},plan:'free',_profileFallback:false};
 return P;
}
async function loadProfileExtras(userId){
 const isCurrent=()=>!!(S&&S.user&&S.user.id===userId&&P&&P.id===userId);
 const [detailsResult,protectedResult]=await Promise.allSettled([
  withTimeout(sb.from('profile_details').select('*').eq('id',userId).maybeSingle(),7000,'Los datos de jugador'),
  withTimeout(sb.from('profile_protected').select('plan').eq('id',userId).maybeSingle(),7000,'El plan de cuenta')
 ]);
 if(!isCurrent())return;
 if(detailsResult.status==='fulfilled'&&!detailsResult.value.error)P.d=detailsResult.value.data||{};
 else console.warn('JOGA profile details unavailable',detailsResult.status==='rejected'?detailsResult.reason:detailsResult.value.error);
 if(protectedResult.status==='fulfilled'&&!protectedResult.value.error)P.plan=(protectedResult.value.data||{}).plan||'free';
 else console.warn('JOGA plan unavailable',protectedResult.status==='rejected'?protectedResult.reason:protectedResult.value.error);
 if(!isCurrent())return;
 try{render()}catch(error){console.error('JOGA profile refresh failed',error)}
 const [cosmeticsResult,statsResult]=await Promise.allSettled([
  withTimeout(loadCosmetics(userId),10000,'La personalización'),
  withTimeout(loadPlayerStats(userId),10000,'Las estadísticas')
 ]);
 if(!isCurrent())return;
 if(cosmeticsResult.status==='fulfilled'){
  try{renderCosmetics()}catch(error){console.error('JOGA cosmetics render failed',error)}
 }else{
  console.warn('JOGA cosmetics unavailable',cosmeticsResult.reason);
  COS={catalog:[],inventory:[],equipped:{},creator:false};
  const note=$('cosmetic-note');if(note)note.textContent='La personalización no está disponible. Tu ficha sigue funcionando.';
 }
 if(statsResult.status==='rejected'){
  console.warn('JOGA stats unavailable',statsResult.reason);
  ['stat-created','stat-joined','stat-upcoming','home-stat-created','home-stat-joined','home-stat-upcoming'].forEach(id=>{const el=$(id);if(el)el.textContent='—'});
  const nextEl=$('home-next-match-content');
  if(nextEl)nextEl.innerHTML='<h3>Actividad no disponible.</h3><p>Tu ficha está lista, pero no pudimos actualizar las estadísticas.</p><button class="home-next-match-btn" type="button" onclick="tab(&quot;play&quot;)">Ir a jugar <span>→</span></button>';
 }
}
let COS={catalog:[],inventory:[],equipped:{},creator:false};
async function loadCosmetics(userId=S&&S.user&&S.user.id){
 const [cat,inv,equ,cre]=await Promise.all([
  sb.from('cosmetic_catalog').select('item_key,slot,display_name,rarity,animated,css_class,active,asset_path,asset_mime').eq('active',true),
  sb.from('cosmetic_inventory').select('item_key').eq('user_id',userId),
  sb.from('cosmetic_equipped').select('slot,item_key').eq('user_id',userId),
  sb.from('creator_entitlements').select('entitlement').eq('user_id',userId).eq('entitlement','creator')
 ]);
 for(const r of [cat,inv,equ,cre])if(r.error)throw r.error;
 if(!S||S.user.id!==userId)return;
 COS.catalog=cat.data||[];COS.inventory=(inv.data||[]).map(x=>x.item_key);
 COS.equipped=Object.fromEntries((equ.data||[]).map(x=>[x.slot,x.item_key]));
 COS.creator=(cre.data||[]).length>0;
}
async function loadPlayerStats(userId=S&&S.user&&S.user.id){
 const parts=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Argentina/Buenos_Aires',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).reduce((o,p)=>(o[p.type]=p.value,o),{});
 const now=parts(),today=now.year+'-'+now.month+'-'+now.day,nowTime=now.hour+':'+now.minute;
 const [created,participations]=await Promise.all([
  sb.from('matches').select('id',{count:'exact',head:true}).eq('organizer_id',userId).neq('status','cancelled'),
  sb.from('match_participants').select('match_id,participant_status').eq('user_id',userId).in('participant_status',['joined','organizer'])
 ]);
 if(created.error)throw created.error;if(participations.error)throw participations.error;
 const ids=[...new Set((participations.data||[]).map(x=>x.match_id))];
 let played=0,upcoming=0,next=null;
 if(ids.length){
  // Participation only means a match that is explicitly marked played/completed.
  // Cancelled, future, and unconfirmed past matches never count as played.
  const{data,error}=await sb.from('matches').select('id,title,area,match_date,start_time,status,modality,venue_name').in('id',ids).order('match_date').order('start_time');
  if(error)throw error;
  const matchRows=data||[];
  played=matchRows.filter(m=>String(m.status||'').toLowerCase()==='completed').length;
  const future=matchRows.filter(m=>['open','full'].includes(String(m.status||'').toLowerCase())&&(m.match_date>today||(m.match_date===today&&(m.start_time||'').slice(0,5)>nowTime)));
  upcoming=future.length;next=future[0]||null;
 }
 if(!S||S.user.id!==userId)return;
 const nextEl=$('home-next-match-content');
 if(nextEl){nextEl.innerHTML=next?'<h3>'+safeText(next.title||'Partido')+'</h3><p>'+safeText(next.area||'')+' · '+safeText(homeDate(next.match_date))+' · '+safeText(String(next.start_time||'').slice(0,5))+'</p><button class="home-next-match-btn" type="button" onclick="tab(\'play\')">Ver partidos <span>→</span></button>':'<h3>Sin partidos por ahora.</h3><p>La próxima pichanga que te anotes aparece acá.</p><button class="home-next-match-btn" type="button" onclick="tab(\'play\')">Buscar partido <span>→</span></button>'}

 $('stat-created').textContent=created.count??0;$('stat-joined').textContent=played;$('stat-upcoming').textContent=upcoming;
 $('home-stat-created').textContent=created.count??0;$('home-stat-joined').textContent=played;$('home-stat-upcoming').textContent=upcoming;
}


let playerSearchSeq=0,playerSearchTimer;
const formatPlayerId=value=>value==null?'pendiente':'#'+String(value).padStart(4,'0');
const playerClean=s=>String(s||'').toLocaleLowerCase('es-AR').replace(/[^\p{L}\p{N}\s_-]/gu,' ').replace(/\s+/g,' ').trim();
async function loadPlayers(term=''){
 const el=$('players-results');if(!el)return;
 const seq=++playerSearchSeq,userId=S&&S.user&&S.user.id;
 if(!userId){el.innerHTML='<p class="empty">Iniciá sesión para explorar jugadores.</p>';return}
 const isCurrent=()=>seq===playerSearchSeq&&!!(S&&S.user&&S.user.id===userId);
 const q=playerClean(term);
 el.innerHTML='<p class="empty">Buscando jugadores…</p>';
 try{
  let query=sb.from('profiles').select('id,username,display_name,avatar_path,updated_at,visibility,player_number').eq('visibility','public').neq('id',S.user.id).order('username').limit(30);
  if(q)query=query.or('username.ilike.%'+q+'%,display_name.ilike.%'+q+'%');
  let result=await query;if(!isCurrent())return;if(result.error&&/player_number|column/i.test(result.error.message||'')){query=sb.from('profiles').select('id,username,display_name,avatar_path,updated_at,visibility').eq('visibility','public').neq('id',userId).order('username').limit(30);if(q)query=query.or('username.ilike.%'+q+'%,display_name.ilike.%'+q+'%');result=await query;}const{data,error}=result;if(error)throw error;if(!isCurrent())return;
  const people=data||[];
  if(!people.length){el.innerHTML='<p class="empty">'+(q?'No encontramos jugadores con esa búsqueda.':'Todavía no hay otros perfiles públicos.')+'</p>';return}
  const detailsResult=await sb.from('profile_details').select('id,favorite_position,favorite_club').in('id',people.map(x=>x.id));
  if(detailsResult.error)throw detailsResult.error;if(!isCurrent())return;
  const details=Object.fromEntries((detailsResult.data||[]).map(x=>[x.id,x]));
  el.innerHTML=people.map(p=>{
   const d=details[p.id]||{},avatar=avUrl(p),firstLetter=initial(p);
   return '<article class="player-card player-card-clickable" data-profile-id="'+safeText(p.id)+'" tabindex="0"><div class="player-avatar"><span>'+safeText(firstLetter)+'</span>'+(avatar?'<img src="'+safeText(avatar)+'" alt="" loading="lazy" onerror="this.remove()">':'')+'</div><div class="player-card-info"><b>'+safeText(p.display_name||p.username)+'</b><span>@'+safeText(p.username)+'</span><small>'+safeText(formatPlayerId(p.player_number)+( [d.favorite_position,d.favorite_club].filter(Boolean).length?' · '+[d.favorite_position,d.favorite_club].filter(Boolean).join(' · '):''))+'</small></div><button type="button" class="player-view-btn" data-player-id="'+safeText(p.id)+'" aria-label="Ver perfil de '+safeText(p.display_name||p.username)+'">Ver perfil <span>↗</span></button></article>'
  }).join('');
 }catch(e){if(!isCurrent())return;console.error('JOGA players',e);el.innerHTML='<p class="empty">No pudimos cargar jugadores. Revisá tu conexión.</p>'}
}

let publicProfileRequestSeq=0,publicProfileReportTarget=null,publicProfileReportContentType='profile';
async function openPublicProfile(userId){
 const modal=$('public-profile-modal');if(!modal||!userId||!S)return;
 const requestSeq=++publicProfileRequestSeq,viewerId=S.user.id;
 const isCurrent=()=>requestSeq===publicProfileRequestSeq&&!!(S&&S.user&&S.user.id===viewerId);
 modal.hidden=false;document.body.classList.add('modal-open');
 $('public-profile-name').textContent='Cargando perfil…';$('public-profile-username').textContent='';$('public-profile-id').textContent='ID JOGA · pendiente';$('public-profile-age').textContent='—';$('public-profile-position').textContent='—';$('public-profile-club').textContent='—';$('public-profile-bio').textContent='';renderProfileTagDisplay($('public-profile-tags'),[]);$('public-profile-fields').hidden=true;
 const avatar=$('public-profile-avatar');avatar.style.backgroundImage='';$('public-profile-initial').textContent='J';
 const banner=$('public-profile-banner');if(banner){banner.style.backgroundImage='';banner.replaceChildren();banner.className='public-profile-banner banner-default';}
 try{
  let profileResult=await sb.from('profiles').select('id,username,display_name,avatar_path,updated_at,visibility,player_number').eq('id',userId).maybeSingle();
  if(!isCurrent())return;
  if(profileResult.error&&/player_number|column/i.test(profileResult.error.message||''))profileResult=await sb.from('profiles').select('id,username,display_name,avatar_path,updated_at,visibility').eq('id',userId).maybeSingle();
  if(!isCurrent())return;
  const {data:profile,error}=profileResult;if(error)throw error;
  if(!profile||profile.visibility!=='public'){toast('Este perfil ya no está disponible.');closePublicProfile();return}publicProfileReportTarget=profile.id;if(banner){try{const equippedResult=await sb.from('cosmetic_equipped').select('item_key').eq('user_id',profile.id).eq('slot','banner').maybeSingle();if(equippedResult.error){console.warn('JOGA public profile equipped banner query failed',equippedResult.error);}else if(equippedResult.data){const catalogResult=await sb.from('cosmetic_catalog').select('item_key,css_class,asset_path').eq('item_key',equippedResult.data.item_key).eq('active',true).maybeSingle();if(catalogResult.error){console.warn('JOGA public profile banner catalog query failed',catalogResult.error);}else if(catalogResult.data){banner.className='public-profile-banner '+(catalogResult.data.css_class||'banner-default');const assetPath=(catalogResult.data.asset_path||('assets/banners/'+catalogResult.data.item_key+'.svg')).replace(/^\/+/, '');const assetUrl=new URL('/joga/'+assetPath,location.origin);assetUrl.searchParams.set('v','20261129-19');banner.style.backgroundImage='url("'+assetUrl.href+'")';banner.style.backgroundSize='cover';banner.style.backgroundPosition='center';banner.style.backgroundRepeat='no-repeat';banner.style.backgroundColor='#151915';}}}catch(bannerError){console.warn('JOGA public profile banner loading failed',bannerError);if(banner){banner.style.backgroundImage='';banner.className='public-profile-banner banner-default';}}}if(!isCurrent())return;publicProfileReportContentType=profile.avatar_path?'avatar':'profile';$('public-profile-report').textContent=profile.avatar_path?'Reportar foto o perfil':'Reportar perfil';$('public-profile-report').hidden=profile.id===S.user.id;
  $('public-profile-name').textContent=profile.display_name||profile.username||'Jugador';
  $('public-profile-username').textContent='@'+(profile.username||'jugador');$('public-profile-id').textContent=formatPlayerId(profile.player_number);
  const avatarUrl=avUrl(profile);avatar.style.backgroundImage=avatarUrl?'url("'+avatarUrl+'")':'';$('public-profile-initial').textContent=avatarUrl?'':initial(profile);
  const {data:details,error:detailsError}=await sb.from('profile_details').select('favorite_position,favorite_club,bio').eq('id',profile.id).maybeSingle();
  const {data:publicAge,error:ageError}=await sb.rpc('public_profile_age',{p_profile_id:profile.id});
  if(!isCurrent())return;
  if(detailsError)console.warn('JOGA public profile details',detailsError);
  if(ageError)console.warn('JOGA public profile age',ageError);
  const d=details||{};
  $('public-profile-age').textContent=publicAge!=null?publicAge+' años':'Sin definir';
  $('public-profile-position').textContent=d.favorite_position||'Sin definir';
  $('public-profile-club').textContent=d.favorite_club||'Sin definir';
  const publicBio=unpackProfileBio(d.bio);$('public-profile-bio').textContent=publicBio.bio||'Este jugador todavía no agregó una presentación.';renderProfileTagDisplay($('public-profile-tags'),publicBio.tags);
  $('public-profile-fields').hidden=false;
 }catch(error){if(!isCurrent())return;console.error('JOGA public profile',error);toast('No pudimos abrir este perfil. Probá de nuevo.');closePublicProfile();}
}
function closePublicProfile(){
 publicProfileReportTarget=null;const rb=$('public-profile-report');if(rb)rb.hidden=true;
 publicProfileRequestSeq++;const modal=$('public-profile-modal');if(modal)modal.hidden=true;document.body.classList.remove('modal-open');
}
$('players-results')?.addEventListener('click',e=>{const viewButton=e.target.closest('.player-view-btn[data-player-id]'),card=e.target.closest('.player-card[data-profile-id]');const userId=viewButton?.dataset.playerId||card?.dataset.profileId;if(userId)openPublicProfile(userId)});
$('players-results')?.addEventListener('keydown',e=>{const card=e.target.closest('.player-card[data-profile-id]');if(card&&e.target===card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openPublicProfile(card.dataset.profileId)}});
$('public-profile-modal')?.addEventListener('click',e=>{if(e.target.closest('[data-close-public-profile]'))closePublicProfile()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('content-report-modal')?.hidden)closeReportDialog();else if(e.key==='Escape'&&!$('public-profile-modal')?.hidden)closePublicProfile()});

window.jogaPlayersRefresh=loadPlayers;

// User-content report flow (profile/avatar)
let reportTargetUserId=null,reportContentType='profile',reportSending=false;
function openReportDialog(userId,contentType='profile'){
 if(!S||!userId||userId===S.user.id){toast('No podés reportar tu propio perfil.');return}
 reportTargetUserId=userId;reportContentType=contentType;
 const modal=$('content-report-modal');if(!modal)return;
 const targetName=$('public-profile-name')?.textContent?.trim()||'Jugador';
 const targetId=$('public-profile-id')?.textContent?.trim()||'ID JOGA · —';
 $('content-report-target-name').textContent=targetName;
 $('content-report-target-id').textContent=targetId;
 $('content-report-details').value='';
 $('content-report-error').textContent='';
 $('content-report-reason').value='sexual_content';
 modal.hidden=false;document.body.classList.add('modal-open');
}
function closeReportDialog(){const m=$('content-report-modal');if(m)m.hidden=true;document.body.classList.remove('modal-open');reportTargetUserId=null}
$('public-profile-report').addEventListener('click',()=>openReportDialog(publicProfileReportTarget,publicProfileReportContentType));
$('content-report-modal').addEventListener('click',e=>{if(e.target.closest('[data-close-report]'))closeReportDialog()});
$('content-report-form').addEventListener('submit',async e=>{
 e.preventDefault();const btn=$('content-report-submit'),err=$('content-report-error');
 const reporterId=S&&S.user&&S.user.id,targetId=reportTargetUserId,contentType=reportContentType;
 if(!reporterId||!targetId||reporterId===targetId){err.textContent='No pudimos identificar el perfil a reportar.';return}
 if(reportSending)return;reportSending=true;btn.disabled=true;err.textContent='';
 try{
  const details=$('content-report-details').value.trim().slice(0,500)||null;
  const{error}=await sb.from('content_reports').insert({reporter_id:reporterId,reported_user_id:targetId,content_type:contentType,reason:$('content-report-reason').value,details});
  if(error){if(error.code==='23505')throw new Error('Ya enviaste un reporte sobre este perfil.');throw error}
  if(!S||!S.user||S.user.id!==reporterId)return;
  closeReportDialog();toast('Reporte enviado. Gracias por ayudar a mantener JOGA segura.');
 }catch(error){if(S&&S.user&&S.user.id===reporterId)err.textContent=msg(error)||'No pudimos enviar el reporte.'}
 finally{reportSending=false;btn.disabled=false}
});

$('players-search')?.addEventListener('input',()=>{clearTimeout(playerSearchTimer);playerSearchTimer=setTimeout(()=>loadPlayers($('players-search').value),250)});

let cosmeticActionBusy=false;
function renderCosmetics(){
 const banners=COS.catalog.filter(x=>x.slot==='banner');
 const grid=$('banner-grid');if(!grid)return;
 grid.innerHTML='';
 for(const item of banners){
  const freeBanner=['argentina_banner','brazil_banner','paraguay_banner','boca_colors_banner','river_colors_banner'].includes(item.item_key),owned=COS.creator||freeBanner||COS.inventory.includes(item.item_key),equipped=COS.equipped.banner===item.item_key;
  const card=document.createElement('button');card.type='button';card.className='cosmetic-card banner-card'+(equipped?' equipped':'')+(owned?' owned':' locked');
  card.innerHTML='<div class="banner-demo '+item.css_class+'"></div><h3></h3><small></small><span class="cosmetic-status"></span>';
  const demo=card.querySelector('.banner-demo');
  demo.style.setProperty('background-image','url("assets/banners/'+item.item_key+'.svg?v=20261128-16")','important');
  card.querySelector('h3').textContent=item.display_name;
  card.querySelector('small').textContent=item.animated?'Efecto especial':'Estático';
  card.querySelector('.cosmetic-status').textContent=equipped?'Equipado · Tocá para quitar':owned?'Tocá para equipar':'Desbloqueo pendiente';
  card.disabled=cosmeticActionBusy;
  card.addEventListener('click',async()=>{if(cosmeticActionBusy)return;if(equipped){await unequipCosmetic('banner');return}if(!owned){toast('Este banner todavía no está desbloqueado.');return}await equipCosmetic(item.item_key)});
  grid.append(card);
 }
 const note=$('cosmetic-note');if(note)note.textContent='Los banners de países y clubes están disponibles. Los de logros y exclusivos se desbloquean por progresión o acceso especial.';
 const banner=COS.catalog.find(x=>x.item_key===COS.equipped.banner);
 const bannerEl=$('profile-banner');
 if(bannerEl){bannerEl.className='profile-banner '+(banner?banner.css_class:'banner-default');bannerEl.style.setProperty('background-image','url("assets/banners/'+(banner?banner.item_key:'starter_banner')+'.svg?v=20261128-16")','important');}
 
}
async function cosmeticAction(action,key){
 if(cosmeticActionBusy||!S?.user?.id)return false; const userId=S.user.id;cosmeticActionBusy=true;renderCosmetics();
 try{
  const result=await sb.rpc(action,action==='equip_cosmetic'?{p_item_key:key}:{p_slot:key});
  if(result.error)throw result.error;
  if(!S||S.user.id!==userId)return false;
  await loadCosmetics(userId);
  if(!S||S.user.id!==userId)return false;
  renderCosmetics();render();toast(action==='equip_cosmetic'?'Banner equipado.':'Banner quitado.');return true;
 }catch(error){if(S&&S.user&&S.user.id===userId)toast((action==='equip_cosmetic'?'No se pudo equipar: ':'No se pudo quitar: ')+msg(error));return false}
 finally{cosmeticActionBusy=false;if(S&&S.user&&S.user.id===userId)renderCosmetics()}
}
async function equipCosmetic(key){return cosmeticAction('equip_cosmetic',key)}
async function unequipCosmetic(slot){return cosmeticAction('unequip_cosmetic',slot)}


const PLAN={free:'Free',elite:'Elite',premium:'Elite'};
const PROFILE_TAG_MARKER='\n\u2063JOGA_TAGS:';
const PROFILE_TAG_LIMIT=5;
const PROFILE_TAG_OPTIONS=[
 {group:'ROL Y ESTILO · GRATIS',items:['Defensor','Muralla','Arquero','Lateral','Goleador','Regateador','Velocista','Capitán','Incansable']},
 {group:'INSIGNIAS ESPECIALES · DESBLOQUEOS',items:['The One','Creador','admid','El Rey','Aura','The God']}
];
const PROFILE_TAG_LOCKED=new Set(['The One','Creador','admid','El Rey','Aura','The God']);
const PROFILE_TAG_AUTHORIZED_USER_ID='80ce44af-d63d-4b00-a946-50afeff3b581';
function canEquipExclusiveTags(){return String(S?.user?.id||'')===PROFILE_TAG_AUTHORIZED_USER_ID;}
let selectedProfileTags=[],profileTagsSaving=false;
const cleanTag=value=>String(value||'').trim().replace(/\s+/g,' ').slice(0,18);
const isD1Tag=value=>String(value||'').toUpperCase()==='D1';
function unpackProfileBio(value){
 const raw=String(value||''),at=raw.lastIndexOf(PROFILE_TAG_MARKER);
 if(at<0)return {bio:raw,tags:[]};
 try{
  const parsed=JSON.parse(raw.slice(at+PROFILE_TAG_MARKER.length));
  const tags=Array.isArray(parsed)?[...new Set(parsed.map(cleanTag).filter(Boolean))].slice(0,PROFILE_TAG_LIMIT):[];
  return {bio:raw.slice(0,at),tags};
 }catch(error){return {bio:raw,tags:[]}}
}
function packProfileBio(value,tags){
 const bio=String(value||'').trim().slice(0,300);
 const clean=[...new Set((tags||[]).map(cleanTag).filter(Boolean))].slice(0,PROFILE_TAG_LIMIT);
 return clean.length?bio+PROFILE_TAG_MARKER+JSON.stringify(clean):bio;
}
function tagClass(tag){const upper=String(tag||'').toUpperCase();if(upper==='THE ONE')return 'profile-tag-theone';if(upper==='CREADOR')return 'profile-tag-creator-exclusive';if(upper==='ADMID')return 'profile-tag-admid';if(upper==='EL REY')return 'profile-tag-king';if(upper==='AURA')return 'profile-tag-aura';if(upper==='SKIBIDI')return 'profile-tag-skibidi';if(upper==='FRUTINOVELERO')return 'profile-tag-frutinovelero';if(upper==='THE GOD')return 'profile-tag-thegod';return 'profile-tag-role'}
function renderProfileTagDisplay(element,tags){
 if(!element)return;element.replaceChildren();
 const clean=[...new Set((tags||[]).map(cleanTag).filter(Boolean))].slice(0,PROFILE_TAG_LIMIT);
 if(!clean.length){element.hidden=true;return}
 clean.forEach(tag=>{const chip=document.createElement('span');chip.className='profile-tag-chip '+tagClass(tag);chip.textContent=tag;if(['CREADOR','ELITE','L1','AURA'].includes(String(tag).toUpperCase()))chip.dataset.special='true';element.append(chip)});
 element.hidden=false;
}
function renderProfileTagPicker(){
 const host=$('profile-tag-picker'),count=$('profile-tag-count');if(!host)return;host.replaceChildren();
 PROFILE_TAG_OPTIONS.forEach(group=>{
  const section=document.createElement('div');section.className='profile-tag-group';
  const heading=document.createElement('span');heading.className='profile-tag-group-title';heading.textContent=group.group;section.append(heading);
  const row=document.createElement('div');row.className='profile-tag-options';
  group.items.forEach(tag=>{
   const selected=selectedProfileTags.includes(tag),locked=PROFILE_TAG_LOCKED.has(tag),button=document.createElement('button');
   button.type='button';button.className='profile-tag-option badge-option '+tagClass(tag)+(selected?' selected':'')+(locked?' locked':'');
   button.textContent=tag;button.setAttribute('aria-pressed',String(selected));if(locked&&!canEquipExclusiveTags())button.setAttribute('aria-label',tag+' · próximamente');
   button.addEventListener('click',async()=>{if(!selected&&locked&&!canEquipExclusiveTags()){toast('Este tag especial todavía no está desbloqueable.');return}if(!selected&&selectedProfileTags.length>=PROFILE_TAG_LIMIT){toast('Ya tenés 5 tags equipados. Sacá uno para agregar otro.');return}const added=toggleProfileTag(tag);await saveProfileTagsInstantly(added,tag)});row.append(button);
  });section.append(row);host.append(section);
 });
 const legacyCustom=selectedProfileTags.filter(tag=>!PROFILE_TAG_OPTIONS.some(group=>group.items.includes(tag)));
 if(legacyCustom.length){
  const section=document.createElement('div');section.className='profile-tag-group';
  const heading=document.createElement('span');heading.className='profile-tag-group-title';heading.textContent='TAGS YA EQUIPADOS';section.append(heading);
  const row=document.createElement('div');row.className='profile-tag-options';
  legacyCustom.forEach(tag=>{const button=document.createElement('button');button.type='button';button.className='profile-tag-option badge-option profile-tag-role selected';button.textContent=tag;button.setAttribute('aria-pressed','true');button.addEventListener('click',async()=>{if(selectedProfileTags.length>=PROFILE_TAG_LIMIT){toast('Ya tenés 5 tags equipados. Sacá uno para agregar otro.');return}const added=toggleProfileTag(tag);await saveProfileTagsInstantly(added,tag)});row.append(button)});
  section.append(row);host.append(section);
 }
 if(count)count.textContent=selectedProfileTags.length+' / '+PROFILE_TAG_LIMIT;
 host.querySelectorAll('button').forEach(button=>button.disabled=profileTagsSaving);
}
function setCosmeticSection(section){
 const banners=$('cosmetic-banners-panel'),tags=$('cosmetic-tags-panel');if(banners)banners.hidden=section!=='banners';if(tags)tags.hidden=section!=='tags';
 document.querySelectorAll('[data-cosmetic-section]').forEach(button=>{const active=button.dataset.cosmeticSection===section;button.classList.toggle('active',active);button.setAttribute('aria-selected',String(active))});
}
document.querySelectorAll('[data-cosmetic-section]').forEach(button=>button.addEventListener('click',()=>setCosmeticSection(button.dataset.cosmeticSection)));
function toggleProfileTag(tag){
 const added=!selectedProfileTags.includes(tag);
 if(!added)selectedProfileTags=selectedProfileTags.filter(x=>x!==tag);
 else if(selectedProfileTags.length>=PROFILE_TAG_LIMIT){toast('Ya tenés 5 tags equipados. Sacá uno para agregar otro.');return false}
 else selectedProfileTags=[...selectedProfileTags,tag];
 renderProfileTagPicker();renderProfileTagDisplay($('profile-home-tags'),selectedProfileTags);return added;
}
async function saveProfileTagsInstantly(added,tag){
 if(!S||!P||!P.id||!P.d){toast('Iniciá sesión para guardar tus tags.');return}
 if(profileTagsSaving)return;
 const userId=S.user.id;
 profileTagsSaving=true;renderProfileTagPicker();
 const targetTags=[...selectedProfileTags],saved=unpackProfileBio(P.d.bio||''),packed=packProfileBio(saved.bio,targetTags);
 try{
  const{error}=await sb.from('profile_details').update({bio:packed}).eq('id',userId);
  if(error)throw error;
  if(!S||S.user.id!==userId||!P||P.id!==userId)return;
  P.d.bio=packed;renderProfileTagDisplay($('profile-home-tags'),targetTags);toast(added?'Tag '+tag+' equipado y guardado.':'Tag '+tag+' quitado.');
 }catch(error){
  if(S&&S.user&&S.user.id===userId&&P&&P.id===userId){
   selectedProfileTags=saved.tags;renderProfileTagPicker();renderProfileTagDisplay($('profile-home-tags'),selectedProfileTags);
   toast('No se pudo guardar el tag: '+msg(error));
  }
 }finally{profileTagsSaving=false;if(S&&S.user&&S.user.id===userId)renderProfileTagPicker()}
}
function render(){
 if(!P)return;
 const displayName=P.display_name||'Jugador JOGA',username=P.username||'jugador',details=P.d||{},planName=PLAN[P.plan]||'Free';
 const profileBio=unpackProfileBio(details.bio);
 $('profile-home-name').textContent=displayName;$('profile-home-user').textContent='@'+username;
 $('profile-home-code').textContent=formatPlayerId(P.player_number);
 $('profile-home-position').textContent=details.favorite_position||'Sin definir';$('profile-home-club').textContent=details.favorite_club||'Sin definir';
 $('profile-home-bio').textContent=profileBio.bio||'Todavía no agregaste una presentación. Editá tu perfil para contar cómo jugás.';
 renderProfileTagDisplay($('profile-home-tags'),profileBio.tags);$('profile-home-plan').textContent='Plan '+planName;
 setAv($('profile-home-av'),P);$('settings-email').textContent=(S&&S.user&&S.user.email)||'';setAv($('pav'),P);
 $('ph2').textContent=displayName;$('pchips').innerHTML='<span class="chip"></span>';$('pchips').firstChild.textContent='@'+username;
 $('p-dn').value=displayName;$('p-un').value=username;$('p-pos').value=details.favorite_position||'';$('p-club').value=details.favorite_club||'';
 $('p-birth').value=details.birth_date||'';$('p-bio').value=profileBio.bio;$('bioc').textContent=$('p-bio').value.length+' de 300';
 selectedProfileTags=profileBio.tags;renderProfileTagPicker();setVis(P.visibility||'public');$('plan').textContent='Plan '+planName;
 $('pmail').textContent='Sesión iniciada con '+((S&&S.user&&S.user.email)||'');
 const sel=$('p-pos');if(details.favorite_position&&![...sel.options].some(o=>o.value===details.favorite_position)){sel.add(new Option(details.favorite_position,details.favorite_position));sel.value=details.favorite_position}
}
async function retryProfile(){
 if(!S||!S.user)return openAuth('f-login');
 const userId=S.user.id,button=$('profile-retry');if(button)button.disabled=true;
 setProfileStatus('Actualizando tu ficha…',false);
 try{
  await loadProfile();if(!S||S.user.id!==userId)return;
  render();setProfileStatus('');
  void loadProfileExtras(userId).catch(error=>console.error('JOGA profile retry extras',error));
 }catch(error){
  console.error('JOGA profile retry failed',error);
  setProfileStatus('Todavía no pudimos cargar tu ficha. Revisá tu conexión y probá otra vez.',true);
 }finally{if(button)button.disabled=false}
}
$('profile-retry').addEventListener('click',retryProfile);
window.jogaRetryProfile=retryProfile;
let vis='public';function setVis(v){vis=v;document.querySelectorAll('#vis button').forEach(b=>b.classList.toggle('on',b.dataset.v===v))}
$('vis').addEventListener('click',e=>{if(e.target.dataset.v)setVis(e.target.dataset.v)});
$('p-bio').addEventListener('input',()=>$('bioc').textContent=$('p-bio').value.length+' de 300');
function resetProfileStatsUI(){
 ['stat-created','stat-joined','stat-upcoming','home-stat-created','home-stat-joined','home-stat-upcoming'].forEach(id=>{const el=$(id);if(el)el.textContent='—'});
 const next=$('home-next-match-content');if(next)next.innerHTML='<h3>Actividad cargando…</h3><p>Actualizando tus estadísticas y próximos partidos.</p>';
}
async function enter(session){
 if(!session||!session.user||!session.user.id)return;
 const userId=session.user.id;
 // The app owns auth state. Commit it before notifying feature modules.
 if(entering&&enteringUserId===userId){S=session;return}
 if(P&&S&&S.user&&S.user.id===userId&&!P._profileFallback){S=session;return}
 entering=true;enteringUserId=userId;S=session;P=createFallbackProfile(session);resetProfileStatsUI();
 publishJogaAuth();
 setProfileStatus('Cargando tu ficha de jugador…',false);
 $('auth').classList.remove('on');tab('home');
 try{render()}catch(initialError){console.error('JOGA initial profile render',initialError);setProfileStatus('Tu cuenta está activa, pero el perfil tuvo un error visual. Probá reintentar.',true)}
 try{
  await loadProfile();
  if(!S||S.user.id!==userId)return;
  render();setProfileStatus('');
  void loadProfileExtras(userId).catch(error=>console.error('JOGA profile extras',error));
  const ca=session.user.email_confirmed_at;
  if(/type=signup/.test(boot)||(ca&&Date.now()-new Date(ca)<300000&&/access_token|[?&]code=/.test(boot))){
   toast('Email confirmado correctamente. Tu cuenta está lista. Entrando a JOGA…',5000);history.replaceState(null,'',location.pathname);setTimeout(()=>location.reload(),1800);
  }
 }catch(error){
  console.error('JOGA profile load failed',error);
  if(S&&S.user.id===userId){
   setProfileStatus('No pudimos actualizar tu ficha desde el servidor. Mostramos los datos básicos de tu cuenta. Podés volver a intentar.',true);
   $('auth').classList.remove('on');tab('home');
   try{render()}catch(renderError){console.error('JOGA fallback render',renderError)}
  }
 }finally{if(enteringUserId===userId){entering=false;enteringUserId=null}}
}
function leave(){
 P=null;S=null;entering=false;enteringUserId=null;
 publishJogaAuth();
 stopCommunityChat();closePublicProfile();
 if(!$('content-report-modal')?.hidden)closeReportDialog();
 resetProfileStatsUI();setProfileStatus('');
 document.querySelectorAll('.auth input').forEach(i=>i.value='');
 openAuth('f-login');
}

/* Community chat — public room for signed-in JOGA players */
let communityChatChannel=null,communityChatMessages=[],communityChatSending=false,lastCommunityMessageAt=0,communityChatRequestSeq=0,communityChatUserId=null;
function communityChatStatus(label,online=false){
 const el=$('community-chat-status');if(!el)return;
 el.textContent=label;el.classList.toggle('online',!!online);
}
function renderCommunityChat(){
 const list=$('community-chat-messages');if(!list)return;
 list.innerHTML='';
 if(!communityChatMessages.length){
  const empty=document.createElement('div');empty.className='chat-empty';
  const mark=document.createElement('span');mark.className='chat-empty-ball';mark.textContent='◉';
  const title=document.createElement('b');title.textContent='La cancha está abierta.';
  const copy=document.createElement('p');copy.textContent='Sé el primero en saludar y arrancar la charla.';
  empty.append(mark,title,copy);list.append(empty);return;
 }
 const fragment=document.createDocumentFragment();
 communityChatMessages.forEach(m=>{
  const row=document.createElement('article');row.className='chat-message'+(S&&m.sender_id===S.user.id?' mine':'');
  const meta=document.createElement('div');meta.className='chat-message-meta';
  const user=document.createElement('b');user.textContent='@'+String(m.sender_username||'jugador').replace(/^@/,'');
  const stamp=document.createElement('time'),date=new Date(m.created_at);
  stamp.textContent=Number.isNaN(date.getTime())?'':date.toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit'});
  meta.append(user,stamp);
  const body=document.createElement('p');body.textContent=m.body||'';
  row.append(meta,body);fragment.append(row);
 });
 list.append(fragment);list.scrollTop=list.scrollHeight;
}
function mergeCommunityChatMessages(rows){
 const byId=new Map(communityChatMessages.map(m=>[m.id,m]));
 (rows||[]).forEach(m=>{if(m&&m.id)byId.set(m.id,m)});
 communityChatMessages=[...byId.values()].sort((a,b)=>new Date(a.created_at)-new Date(b.created_at)).slice(-60);
 renderCommunityChat();
}
function stopCommunityChat(){
 communityChatRequestSeq++;communityChatUserId=null;
 if(communityChatChannel&&sb)sb.removeChannel(communityChatChannel);
 communityChatChannel=null;communityChatMessages=[];
 renderCommunityChat();communityChatStatus('INICIÁ SESIÓN');
}
function showCommunityChatError(error){
 const list=$('community-chat-messages');if(!list)return;
 list.innerHTML='';
 const card=document.createElement('div');card.className='chat-empty chat-setup-message';
 const title=document.createElement('b'),copy=document.createElement('p');
 const detail=String(error&&(error.message||error.details||error.code)||error||'');
 if(/community_messages|PGRST205|42P01|relation .* does not exist/i.test(detail)){
  title.textContent='El chat está preparado, falta activarlo.';
  copy.textContent='Todavía no está creada la tabla de mensajes en Supabase. La configuración está en supabase/community_chat_setup.sql.';
  communityChatStatus('CONFIGURACIÓN PENDIENTE');
 }else{
  title.textContent='No pudimos cargar los mensajes.';
  copy.textContent='Revisá tu conexión e intentá de nuevo.';
  communityChatStatus('SIN CONEXIÓN');
 }
 card.append(title,copy);list.append(card);
}
async function loadCommunityChat(){
 const list=$('community-chat-messages');if(!list)return;
 if(!sb){communityChatStatus('SIN CONEXIÓN');return}
 if(!S||!P){communityChatStatus('INICIÁ SESIÓN');return}
 const userId=S.user.id,seq=++communityChatRequestSeq;
 const isCurrent=()=>seq===communityChatRequestSeq&&!!(S&&S.user&&S.user.id===userId&&P&&P.id===userId);
 communityChatUserId=userId;communityChatStatus('CARGANDO');
 if(!communityChatChannel){
  communityChatChannel=sb.channel('joga-community-chat')
   .on('postgres_changes',{event:'INSERT',schema:'public',table:'community_messages'},payload=>{if(isCurrent())mergeCommunityChatMessages([payload.new])})
   .subscribe(status=>{
    if(!isCurrent())return;
    if(status==='SUBSCRIBED')communityChatStatus('EN VIVO',true);
    else if(status==='CHANNEL_ERROR'||status==='TIMED_OUT')communityChatStatus('REINTENTANDO');
    else if(status==='CLOSED')communityChatStatus('DESCONECTADO');
   });
 }
 try{
  const{data,error}=await sb.from('community_messages').select('id,sender_id,sender_username,body,created_at').order('created_at',{ascending:false}).limit(60);
  if(!isCurrent())return;
  if(error)throw error;
  mergeCommunityChatMessages((data||[]).reverse());
 }catch(error){if(!isCurrent())return;console.error('JOGA community chat',error);showCommunityChatError(error)}
}
const communityChatForm=$('community-chat-form');
if(communityChatForm)communityChatForm.addEventListener('submit',async e=>{
 e.preventDefault();
 const input=$('community-chat-input'),button=$('community-chat-send');
 if(!S||!P){toast('Iniciá sesión para escribir en la comunidad.');return}
 const userId=S.user.id,username=P.username,body=input.value.trim();
 if(!body)return;
 if(body.length>500){toast('El mensaje no puede superar los 500 caracteres.');return}
 if(communityChatSending)return;
 if(Date.now()-lastCommunityMessageAt<1200){toast('Esperá un segundo antes de enviar otro mensaje.');return}
 communityChatSending=true;button.disabled=true;
 try{
  const{error}=await sb.from('community_messages').insert({sender_id:userId,sender_username:username,body});
  if(error)throw error;
  if(!S||!S.user||S.user.id!==userId||!P||P.id!==userId)return;
  lastCommunityMessageAt=Date.now();input.value='';$('community-chat-count').textContent='0 / 500';
  await loadCommunityChat();
 }catch(error){if(!S||!S.user||S.user.id!==userId)return;console.error('JOGA send community message',error);toast(/community_messages|PGRST205|42P01|does not exist/i.test(String(error.message||error))?'El chat todavía no está habilitado en JOGA.':'No se pudo enviar el mensaje. Revisá la conexión e intentá otra vez.')}
 finally{communityChatSending=false;button.disabled=false}
});
const communityChatInput=$('community-chat-input');
if(communityChatInput)communityChatInput.addEventListener('input',()=>{$('community-chat-count').textContent=communityChatInput.value.length+' / 500'});
window.jogaCommunityRefresh=loadCommunityChat;
window.jogaCommunityJump=(target,button)=>{
 const node=document.getElementById(target);if(!node)return;
 node.scrollIntoView({behavior:'smooth',block:'start'});
 if(button){document.querySelectorAll('#v-community .community-shortcut').forEach(x=>x.classList.remove('active'));button.classList.add('active')}
};

$('pf').addEventListener('submit',async e=>{e.preventDefault();const er=$('perr');er.textContent='';er.classList.remove('ok');
 const dn=$('p-dn').value.trim(),un=$('p-un').value.trim().toLowerCase();
 if(dn.length<1||dn.length>40){er.textContent='El nombre visible debe tener entre 1 y 40 caracteres.';return}
 if(!/^[a-z0-9_]{3,20}$/.test(un)){er.textContent='El usuario debe tener de 3 a 20 caracteres: minúsculas, números o guion bajo.';return}
 const birth=$('p-birth').value;if(!birth){er.textContent='Ingresá tu fecha de nacimiento.';return}if(age(birth)<13){er.textContent='Tenés que tener al menos 13 años para usar JOGA.';return}
 const userId=S&&S.user&&S.user.id,profileId=P&&P.id;if(!userId||profileId!==userId){er.textContent='La sesión cambió. Volvé a entrar antes de guardar.';return}
 $('psave').disabled=true;
 try{
  const up={};if(dn!==P.display_name)up.display_name=dn;if(un!==P.username)up.username=un;if(vis!==P.visibility)up.visibility=vis;
  if(Object.keys(up).length){
   const{data,error}=await sb.from('profiles').update(up).eq('id',userId).select('id').maybeSingle();
   if(error)throw error;if(!data)throw new Error('profile_update_no_row');
  }
  if(!S||!S.user||S.user.id!==userId||!P||P.id!==userId)return;
  const det={favorite_position:$('p-pos').value||null,favorite_club:$('p-club').value.trim()||null,birth_date:$('p-birth').value||null,bio:packProfileBio($('p-bio').value,selectedProfileTags)};
  const{data,error}=await sb.from('profile_details').update(det).eq('id',userId).select('id').maybeSingle();
  if(error)throw error;if(!data)throw new Error('profile_details_update_no_row');
  if(!S||!S.user||S.user.id!==userId||!P||P.id!==userId)return;
  await loadProfile();if(!S||S.user.id!==userId)return;await loadProfileExtras(userId);if(S&&S.user.id===userId)toast('Perfil guardado.');
 }catch(x){if(S&&S.user&&S.user.id===userId) {console.error('JOGA profile save error',x);er.textContent=profileSaveError(x)}}
 finally{$('psave').disabled=false}
});
$('settings-signout').addEventListener('click',()=>sb.auth.signOut());
$('top-menu-button')?.addEventListener('click',()=>{const menu=$('top-menu'),button=$('top-menu-button');if(!menu||!button)return;const opening=menu.hidden;menu.hidden=!opening;button.setAttribute('aria-expanded',String(opening));});
document.addEventListener('click',e=>{if(!e.target.closest('.top-actions')){const menu=$('top-menu'),button=$('top-menu-button');if(menu)menu.hidden=true;if(button)button.setAttribute('aria-expanded','false')}});
$('phbtn').addEventListener('click',()=>$('pfile').click());
const why=x=>' ('+((x&&(x.message||x.name))||String(x))+')';
async function square(file){
 // If browser image decoding/canvas conversion fails, upload the original supported file instead.
 try{
  let src=null,w=0,h=0;
  if(window.createImageBitmap){try{src=await createImageBitmap(file);w=src.width;h=src.height}catch(e){src=null}}
  if(!src){const url=URL.createObjectURL(file);try{src=await new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>j(new Error('el navegador no pudo abrir la imagen'));i.src=url});w=src.naturalWidth;h=src.naturalHeight}finally{URL.revokeObjectURL(url)}}
  if(!w||!h)throw new Error('imagen sin dimensiones válidas');
  const side=Math.min(w,h),sz=Math.min(512,side),canvas=document.createElement('canvas');canvas.width=canvas.height=sz;
  const ctx=canvas.getContext('2d');if(!ctx)throw new Error('canvas no disponible');
  ctx.drawImage(src,(w-side)/2,(h-side)/2,side,side,0,0,sz,sz);
  let out=await new Promise(resolve=>canvas.toBlob(resolve,'image/webp',.85));
  if(!out||out.type!=='image/webp')out=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
  if(!out)throw new Error('no se pudo convertir la imagen');
  return out;
 }catch(error){
  console.warn('JOGA: no se pudo preparar la foto; se sube original',error);
  return file;
 }}
$('pfile').addEventListener('change',async ev=>{const f=ev.target.files[0];if(!f)return;const er=$('perr');er.textContent='';er.classList.remove('ok');
 if(!['image/jpeg','image/png','image/webp','image/gif'].includes(f.type)){ev.target.value='';er.textContent='La foto debe ser JPG, PNG, WebP o GIF.';return}
 if(f.size>5*1024*1024){ev.target.value='';er.textContent='La imagen es demasiado grande (máximo 5 MB).';return}
 const userId=S&&S.user&&S.user.id,profileId=P&&P.id;if(!userId||profileId!==userId){ev.target.value='';er.textContent='La sesión cambió. Volvé a intentar.';return}
 $('phbtn').disabled=true;let step=0;
 try{
  // Keep GIF bytes intact so animation and transparency survive; static images are cropped/compressed as before.
  const b=f.type==='image/gif'?f:await square(f);
  if(!S||!S.user||S.user.id!==userId||!P||P.id!==userId)throw new Error('La sesión cambió durante la preparación. No se subió la imagen.');
  if(b.size>5*1024*1024)throw new Error('la imagen supera el límite de 5 MB');
  step=1;const ext=b.type==='image/gif'?'gif':b.type==='image/png'?'png':b.type==='image/jpeg'?'jpg':'webp',path=userId+'/avatar-'+Date.now()+'.'+ext,old=P.avatar_path;
  const{error}=await sb.storage.from('avatars').upload(path,b,{upsert:true,contentType:b.type});if(error)throw error;
  if(!S||!S.user||S.user.id!==userId||!P||P.id!==userId)throw new Error('La sesión cambió durante la subida. La imagen se subió, pero no se aplicó a tu perfil.');
  step=2;const{data:updatedProfile,error:e2}=await sb.from('profiles').update({avatar_path:path}).eq('id',userId).select('*').single();if(e2)throw e2;
  if(!S||!S.user||S.user.id!==userId||!P||P.id!==userId)return;
  if(old&&old!==path)await sb.storage.from('avatars').remove([old]);
  // Merge avatar data into the current profile; don't reload and blank out profile_details/tags.
  P={...P,...updatedProfile};
  render();toast(b.type==='image/gif'?'GIF animado actualizado.':'Foto actualizada.');
 }catch(x){console.error('foto',step,x);er.textContent=['No se pudo leer o preparar la imagen','No se pudo subir la imagen','No se pudo guardar la imagen en tu perfil'][step]+why(x)+'.'}
 finally{$('phbtn').disabled=false;ev.target.value=''}});
function tab(t){if(t!=='community'&&communityChatChannel)stopCommunityChat();if(t==='edit'&&P)setAv($('pav'),P);document.querySelectorAll('.dock .t').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
 ['home','play','explore','academy','community','players','me','edit','customize','settings'].forEach(v=>{const el=$('v-'+v);if(el)el.classList.toggle('on',t===v)});
 if(t==='me'){if(P){try{render()}catch(profileRenderError){console.error('JOGA Mi ID render',profileRenderError);setProfileStatus('No pudimos mostrar todos los datos de tu ficha. Probá actualizarla.',true)}}else if(S)setProfileStatus('Estamos cargando tu ficha de jugador…',false)}
 if(t==='players'&&window.jogaPlayersRefresh)window.jogaPlayersRefresh();
 if(t==='play'&&window.jogaMatchesRefresh)window.jogaMatchesRefresh();
 if(t==='community'&&window.jogaCommunityRefresh)window.jogaCommunityRefresh();
 $('main').scrollTo({top:0,behavior:'smooth'})}
show(0);
const authErrorParams=new URLSearchParams(location.search);const hashParams=new URLSearchParams(location.hash.replace(/^#/,''));
const authError=authErrorParams.get('error_description')||hashParams.get('error_description')||authErrorParams.get('error')||hashParams.get('error')||authErrorParams.get('error_code')||hashParams.get('error_code');
if(authError){
 const authErrorText=String(authError).toLowerCase();
 const authErrorMessage=/expired|invalid|already.*used|used.*token|otp_expired|access_denied/i.test(authErrorText)
  ?'El enlace ya venció o fue utilizado. Si ya confirmaste tu email, probá iniciar sesión. Si todavía no, volvé al registro y pedí que te enviemos otro correo.'
  :/rate|too many/i.test(authErrorText)?'Se enviaron demasiados intentos. Esperá un rato antes de pedir otro enlace.':'No se pudo completar la confirmación. Probá iniciar sesión o solicitá un nuevo enlace.';
 if(sb)sb.auth.getSession().then(({data})=>{if(data.session)return;openAuth('f-login');setErr($('f-login'),authErrorMessage)}).catch(()=>{openAuth('f-login');setErr($('f-login'),authErrorMessage)});
 else setTimeout(()=>{openAuth('f-login');setErr($('f-login'),authErrorMessage)},50);
}
if(sb){sb.auth.onAuthStateChange((ev,session)=>{setTimeout(()=>{
  if(ev==='PASSWORD_RECOVERY'){recovering=true;openAuth('f-reset');return}
  if(session&&!recovering)enter(session);else if(!session&&ev==='SIGNED_OUT')leave()},0)});
 sb.auth.getSession().then(({data})=>{if(data.session)enter(data.session);else if(!/error_description=|type=recovery/.test(boot))openAuth('f-login')}).catch(error=>{console.error('JOGA session restore failed',error);openAuth('f-login');setErr($('f-login'),'No pudimos recuperar tu sesión. Volvé a entrar.')})}
else{openAuth('f-login');setErr($('f-login'),'No se pudo cargar la conexión. Revisá tu internet y recargá.')}
if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
