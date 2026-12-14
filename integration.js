import * as cloud from './cloud.js';
const source='https://raw.githubusercontent.com/yuhonas/free-exercise-db/1932bd844ae839ec2d9bcdc95be43f49636ee0d4/exercises/';
const media={
 'push-up':['Pushups',0,1],'barbell-deadlift':['Barbell_Deadlift',0,1],'one-arm-row':['One-Arm_Dumbbell_Row',0,1],
 'front-plank':['Plank',1,1],'barbell-bench':['Barbell_Bench_Press_-_Medium_Grip',0,1],
 'hammer-curl':['Hammer_Curls',0,1],'dumbbell-shrug':['Dumbbell_Shrug',0,1],'lateral-raise':['Side_Lateral_Raise',0,1],
 'reverse-crunch':['Reverse_Crunch',0,1],'floor-press':['Dumbbell_Floor_Press',0,1],
 'neck-isometric':['Isometric_Neck_Exercise_-_Front_And_Back',0,1],'mountain-climber':['Mountain_Climbers',0,1]
};
const cues={
'goblet-squat':'ഭാരം നെഞ്ചിന് അടുത്തായി പിടിക്കുക. മുട്ടുകൾ കാൽവിരലുകളുടെ ദിശയിൽ വളച്ച് താഴുക; പാദം മുഴുവൻ നിലത്ത് വയ്ക്കുക.',
'push-up':'തല മുതൽ കുതികാൽ വരെ ശരീരം നേരെ. കൈമുട്ട് ഏകദേശം 30–45 ഡിഗ്രി ചരിവിൽ. നെഞ്ച് പതുക്കെ താഴ്ത്തി തള്ളിയുയർത്തുക.',
'barbell-deadlift':'നട്ടെല്ല് സ്വാഭാവിക നിലയിൽ വച്ച് ബാർ കാലിനോട് ചേർത്ത് ഉയർത്തുക. പുതിയ ഭാരത്തിൽ പരിശീലകന്റെ സഹായം തേടുക.',
'one-arm-row':'സ്ഥിരമായ ബെഞ്ചിൽ ഒരു കൈ താങ്ങി, മറ്റേ കൈയിലെ ഭാരം അരയിലേക്ക് വലിക്കുക. ശരീരം തിരിക്കരുത്.',
'front-plank':'കൈമുട്ടുകൾ തോളിനു താഴെ. വയറും ഇടുപ്പും മുറുക്കി ശരീരം നേരെയാക്കി ശ്വാസം തുടരുക.',
'reverse-lunge':'ഒരു കാൽ പിന്നിലേക്ക് വച്ച് രണ്ട് മുട്ടുകളും വളയ്ക്കുക. മുന്നിലെ മുട്ട് കാൽവിരലുകളുടെ ദിശയിൽ നിലനിർത്തുക.',
'lat-pulldown':'തുടയ്ക്കുള്ള പാഡ് ക്രമീകരിക്കുക. ബാർ നെഞ്ചിന്റെ മുകളിലേക്ക് നിയന്ത്രിച്ച് വലിച്ച് മടക്കുക; കഴുത്തിനു പിന്നിലേക്ക് വലിക്കരുത്.',
'mountain-climber':'കൈകൾ തോളിനു താഴെ വച്ച് അരക്കെട്ട് സ്ഥിരമാക്കി മുട്ടുകൾ മാറിമാറി നെഞ്ചിലേക്ക് അടുപ്പിക്കുക.',
'barbell-bench':'കാലുകൾ നിലത്ത് ഉറപ്പിക്കുക. സുരക്ഷാ റാക്കോ സ്പോട്ടറോ ഉപയോഗിച്ച് ബാർ നിയന്ത്രിച്ച് നെഞ്ചിലേക്ക് താഴ്ത്തി ഉയർത്തുക.',
'lateral-raise':'ഭാരം കുറഞ്ഞതിൽ തുടങ്ങി കൈമുട്ടുകൾ അല്പം വളച്ച് കൈകൾ വശങ്ങളിലേക്ക് തോളിന്റെ ഉയരം വരെ ഉയർത്തുക.',
'hammer-curl':'കൈപ്പത്തികൾ പരസ്പരം അഭിമുഖമായി വച്ച് കൈമുട്ട് വളയ്ക്കുക. ശരീരം ആട്ടരുത്.',
'dumbbell-shrug':'തോളുകൾ നേരെ മുകളിലേക്ക് ഉയർത്തി അൽപം പിടിച്ച ശേഷം താഴ്ത്തുക; തോളുകൾ കറക്കരുത്.',
'reverse-crunch':'മലർന്നു കിടന്ന് മുട്ടുകൾ നെഞ്ചിലേക്ക് അടുപ്പിച്ച് ഇടുപ്പ് അല്പം ഉയർത്തുക. വേഗത്തിൽ ആട്ടരുത്.',
'calf-raise':'ഭിത്തിയിൽ താങ്ങി കുതികാൽ ഉയർത്തുക; പതുക്കെ താഴ്ത്തുക.',
'romanian-deadlift':'മുട്ടുകൾ അൽപം വളച്ച് ഇടുപ്പ് പിന്നിലേക്ക് നീക്കുക. നടുവ് വളയ്ക്കാതെ ഭാരം കാലിനോട് ചേർത്ത് താഴ്ത്തുക.',
'floor-press':'മലർന്നു കിടന്ന് കൈമുട്ട് നിലത്തെ സ്പർശിക്കും വരെ താഴ്ത്തി ഭാരം നിയന്ത്രിച്ച് ഉയർത്തുക.',
'shoulder-circles':'തോളുകൾ സാവധാനത്തിൽ വൃത്താകൃതിയിൽ ചലിപ്പിക്കുക; വേദനയില്ലാത്ത പരിധി പാലിക്കുക.',
'hip-flexor-stretch':'ഒരു മുട്ട് നിലത്ത് വച്ച് ഇടുപ്പ് അല്പം മുന്നോട്ട് നീക്കുക; നടുവ് വളയ്ക്കരുത്.',
'neck-isometric':'തല ചലിപ്പിക്കാതെ കൈകൊണ്ട് നേരിയ പ്രതിരോധം നൽകുക. കഴുത്തിന് വേദനയോ തലകറക്കമോ ഉണ്ടെങ്കിൽ നിർത്തുക.'
};
let language='en';try{language=localStorage.getItem('kinetiq.language')==='ml'?'ml':'en'}catch{}
let user=null,history=[],photoTimer=null;
let refresh=()=>{};
const tr=(en,ml)=>language==='ml'?ml:en;
const q=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const photo=(record,i)=>source+record[0]+'/'+record[i]+'.jpg';
export function decorateCards(){
 document.querySelectorAll('.exercise-card').forEach(card=>{
  const id=card.dataset.id, el=card.querySelector('.exercise-thumb');if(!el)return;
  const m=media[id];el.style.setProperty('--photo','none');el.style.backgroundImage='none';el.classList.add('specific-media');
  el.querySelectorAll('.thumb-person,.thumb-grid,.tiny-equipment,.specific-photo,.media-missing').forEach(x=>x.remove());
  if(m){const img=document.createElement('img');img.className='specific-photo';img.alt=card.querySelector('h3').textContent+' position photograph';img.loading='lazy';img.src=photo(m,1);img.onerror=()=>{img.remove();el.append(Object.assign(document.createElement('span'),{className:'media-missing',textContent:'Photo unavailable'}));};el.prepend(img);}
  else el.append(Object.assign(document.createElement('span'),{className:'media-missing',textContent:tr('Exercise photo pending','ചിത്രം ലഭ്യമാക്കാനുണ്ട്')}));
 });
}
export function stopDemo(){clearInterval(photoTimer);photoTimer=null;}
export function showDemo(ex){
 stopDemo();const panel=q('.modal-animation');if(!panel)return;
 panel.replaceChildren();const m=media[ex.id];
 if(m){
  const img=document.createElement('img');img.className='demo-photo';img.alt=ex.name+' exercise position';img.src=photo(m,1);panel.append(img);
  const controls=document.createElement('div');controls.className='demo-controls';const note=document.createElement('span');note.textContent=m[1]===m[2]?tr('Hold position photograph','സ്ഥിരമായ പോസിഷൻ ചിത്രം'):tr('Position photo sequence · not full-motion video','രണ്ട് ചിത്രങ്ങളുള്ള ഡെമോ · പൂർണ വീഡിയോ അല്ല');
  controls.append(note);
  if(m[1]!==m[2]){
   const btn=document.createElement('button');btn.className='light-btn';btn.textContent=tr('Play sequence','ഡെമോ പ്ലേ ചെയ്യുക');let index=1;
   btn.onclick=()=>{if(photoTimer){stopDemo();btn.textContent=tr('Play sequence','ഡെമോ പ്ലേ ചെയ്യുക');return;}btn.textContent=tr('Pause','നിർത്തുക');photoTimer=setInterval(()=>{index=index===1?2:1;img.src=photo(m,index)},1500);};
   controls.append(btn);
  }
  img.onerror=()=>{stopDemo();img.remove();controls.textContent=tr('Photo unavailable. Follow the written guidance.','ചിത്രം ലഭ്യമല്ല. നിർദ്ദേശങ്ങൾ വായിക്കുക.');};
  panel.append(controls);
 }else{const p=document.createElement('p');p.className='media-missing';p.textContent=tr('Exercise-specific media is awaiting review. Follow the written instructions.','ഈ വ്യായാമത്തിന്റെ ചിത്രം പരിശോധിച്ച് ചേർക്കാനുണ്ട്. നിർദ്ദേശങ്ങൾ വായിക്കുക.');panel.append(p);}
 if(language==='ml'&&cues[ex.id])q('#modalCue').textContent=cues[ex.id];
}
function setLanguage(value){
 language=value;try{localStorage.setItem('kinetiq.language',value)}catch{}document.documentElement.lang=value;
 const names={dashboard:['Dashboard','ഹോം'],exercises:['Exercises','വ്യായാമങ്ങൾ'],plans:['My plans','പ്ലാനുകൾ'],nutrition:['Nutrition','പോഷണം'],progress:['Progress','പുരോഗതി'],settings:['Settings','ക്രമീകരണങ്ങൾ']};
 document.querySelectorAll('.nav-item[data-view],.mobile-nav-item[data-view],.settings-link').forEach(btn=>{let t=btn.querySelector('small')||btn.querySelector('span:nth-child(2)');let pair=names[btn.dataset.view];if(t&&pair)t.textContent=tr(...pair);});
 const labels={'.nav-item.open-trainer span:nth-child(2)':['Personal trainer','പേഴ്സണൽ ട്രെയിനർ'],'.center-action small':['Coach','ട്രെയിനർ'],'.dashboard-heading h1':['Good morning.','സ്വാഗതം.'],'.dashboard-heading .heading-sub':['Build strength one session at a time.','ഓരോ പരിശീലനത്തിലൂടെയും ശക്തി വർധിപ്പിക്കാം.'],'.trainer-feature h2':['Train with purpose.','ലക്ഷ്യത്തോടെ പരിശീലിക്കാം.'],'.trainer-feature p':['Get exercise guidance, workout suggestions and nutrition basics.','വ്യായാമ രീതി, പരിശീലന പ്ലാൻ, പോഷകാഹാര നിർദ്ദേശങ്ങൾ.'],'.trainer-feature .primary-btn':['Talk to your coach','ട്രെയിനറോട് ചോദിക്കുക'],'#exercisesView h1':['Find your next move.','അനുയോജ്യമായ വ്യായാമം കണ്ടെത്താം.'],'#plansView h1':['Plans that fit your life.','നിങ്ങൾക്ക് അനുയോജ്യമായ പ്ലാനുകൾ.'],'#nutritionView h1':['Eat with intention.','ആരോഗ്യകരമായ ഭക്ഷണം.'],'#progressView h1':['Small wins, stacked.','നിങ്ങളുടെ പുരോഗതി.'],'#settingsView h1':['Make it yours.','നിങ്ങളുടെ ക്രമീകരണങ്ങൾ.'],'.drawer-header h2':['Your personal trainer','നിങ്ങളുടെ പേഴ്സണൽ ട്രെയിനർ']};
 for(const [selector,pair] of Object.entries(labels)){const node=q(selector);if(node)node.textContent=tr(...pair);}
 q('#exerciseSearch').placeholder=tr('Search exercises or muscles…','വ്യായാമം അല്ലെങ്കിൽ മസിൽ തിരയുക…');q('#coachInput').placeholder=tr('Ask your coach…','ട്രെയിനറോട് ചോദിക്കുക…');
 const google=q('#googleLogin');if(google)google.textContent=tr('Continue with Google','Google ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക');const toggle=q('#kinetiqLang');if(toggle)toggle.textContent=tr('മലയാളം','English');
 decorateCards();updateAccount();
}
function updateAccount(){const button=q('#kinetiqAccount');if(button)button.textContent=user?tr('My account','എന്റെ അക്കൗണ്ട്'):tr('Sign in','ലോഗിൻ');const status=q('#cloudAccountStatus');if(status)status.textContent=user?user.email:cloud.configured?tr('Sign in to save progress across devices.','പുരോഗതി ക്ലൗഡിൽ സേവ് ചെയ്യാൻ ലോഗിൻ ചെയ്യുക.'):tr('Cloud setup required. Guest mode is available.','ക്ലൗഡ് ക്രമീകരണം ആവശ്യമാണ്. ഗസ്റ്റ് മോഡ് ലഭ്യമാണ്.');}
async function updateHistory(){const panel=q('#cloudHistory');if(!panel)return;panel.replaceChildren();if(!user){panel.textContent=tr('Sign in to view cloud workout history.','ക്ലൗഡ് ചരിത്രം കാണാൻ ലോഗിൻ ചെയ്യുക.');return;}try{const items=await cloud.getSessions();if(!items.length){panel.textContent=tr('No cloud sessions yet.','ക്ലൗഡിൽ സെഷനുകളില്ല.');return;}for(const item of items.slice(0,20)){const p=document.createElement('p');p.textContent=new Date(item.performed_at).toLocaleDateString(language==='ml'?'ml-IN':'en-IN')+' · '+Math.round(item.seconds/60)+' min';panel.append(p);}}catch(e){panel.textContent=e.message;}}
export async function saveCloudSession(entry,owner){if(!user||user.id!==owner)return false;try{await cloud.addSession({...entry,id:crypto.randomUUID()});await updateHistory();return true}catch(e){return false}}
export function signedIn(){return user?.id||null}
export function coachEnabled(){return cloud.configured&&Boolean(user)}
export async function realCoach(message){
 const text=message.trim();if(!text)return '';
 if(!user)throw new Error(tr('Sign in to access the AI personal trainer.','AI ട്രെയിനറിനായി ലോഗിൻ ചെയ്യുക.'));
 if(!cloud.configured)throw new Error('Cloud setup required.');
 const owner=user.id;const form=q('#trainingProfile');let request=text;if(form?.elements.share?.checked){const values=Object.fromEntries(new FormData(form));request=('Training preferences (user approved): '+JSON.stringify(values)+'\nQuestion: '+text).slice(0,1800);}const answer=await cloud.askCoach(request,language,history);if(user?.id!==owner)throw new Error('Account changed. Ask again.');
 history.push({role:'user',content:text},{role:'assistant',content:answer});history=history.slice(-6);
 return answer;
}
async function loadPreferences(){const form=q('#trainingProfile');if(!form)return;form.reset();if(!user)return;const owner=user.id;try{const data=await cloud.getProfile();if(user?.id!==owner)return;for(const [k,v] of Object.entries(data)){const field=form.elements.namedItem(k);if(!field)continue;if(field.type==='checkbox')field.checked=v==='on';else field.value=v;}}catch(e){q('#profileStatus').textContent=e.message;}}
export function installIntegration(){
 const actions=q('.top-actions');const lang=q('#kinetiqLang')||document.createElement('button');lang.id='kinetiqLang';lang.className='outline-btn';lang.onclick=()=>setLanguage(language==='en'?'ml':'en');
 const account=q('#kinetiqAccount')||document.createElement('button');account.id='kinetiqAccount';account.className='primary-btn';actions.prepend(lang,account);
 const dialog=q('#kinetiqAuth')||document.createElement('dialog');dialog.id='kinetiqAuth';dialog.innerHTML='<form method="dialog"><button class="auth-close" aria-label="Close">×</button></form><h2>My account / അക്കൗണ്ട്</h2><p id="cloudAccountStatus"></p><button id="googleLogin" class="outline-btn full-btn" type="button">Continue with Google</button><p id="authDivider">or sign in with email</p><form id="authForm"><label>Email<input name="email" type="email" required autocomplete="email"></label><label>Password<input name="password" type="password" minlength="8" required autocomplete="current-password"></label><button type="submit" class="primary-btn">Sign in</button><button type="button" id="registerAccount" class="outline-btn">Create account</button></form><button id="logoutAccount" class="outline-btn" hidden>Sign out</button><p id="authMessage" role="status"></p>';
 document.body.append(dialog);account.onclick=()=>{updateAccount();if(!dialog.open)dialog.showModal();};q('.top-avatar')?.addEventListener('click',()=>account.click());q('.profile-mini')?.addEventListener('click',()=>account.click());
 const form=q('#authForm');const message=q('#authMessage');const change=()=>{form.hidden=Boolean(user);q('#googleLogin').hidden=Boolean(user);q('#authDivider').hidden=Boolean(user);q('#logoutAccount').hidden=!user;updateAccount();updateHistory();loadPreferences();};
 async function authAction(register){if(!form.reportValidity())return;if(!cloud.configured){message.textContent='Cloud setup required. Contact the app administrator.';return;}const data=new FormData(form);message.textContent='Connecting…';try{if(register){const ok=await cloud.signUp(data.get('email'),data.get('password'));message.textContent=ok?'Account created.':'Check your email to confirm your account, then sign in.';}else{await cloud.signIn(data.get('email'),data.get('password'));message.textContent='Signed in.';}user=await cloud.currentUser();history=[];form.reset();change();}catch(e){message.textContent=e.message;}}
 q('#googleLogin').onclick=async()=>{const b=q('#googleLogin');b.disabled=true;message.textContent='Connecting to Google…';try{await cloud.signInWithGoogle()}catch(e){message.textContent=e.message;b.disabled=false}};
 form.onsubmit=e=>{e.preventDefault();authAction(false)};q('#registerAccount').onclick=()=>authAction(true);
 q('#logoutAccount').onclick=async()=>{try{await cloud.signOut()}catch{}finally{user=null;history=[];document.querySelectorAll('.chat-area .user-bubble:not(#userBubble),.chat-area .coach-bubble:not(:first-child):not(#coachReply)').forEach(n=>n.remove());message.textContent='Signed out.';change();}};
 const preferences=document.createElement('section');preferences.className='side-card cloud-history';preferences.innerHTML='<h3>Training profile / പരിശീലന പ്രൊഫൈൽ</h3><form id="trainingProfile" class="training-profile"><label>Goal / ലക്ഷ്യം<select name="goal"><option>Muscle gain</option><option>Fat loss</option><option>Body recomposition</option><option>Fitness</option></select></label><label>Level / നിലവാരം<select name="level"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label><label>Equipment / ഉപകരണങ്ങൾ<select name="equipment"><option>No equipment</option><option>Dumbbells</option><option>Gym equipment</option></select></label><label>Minutes / മിനിറ്റ്<input type="number" name="minutes" min="10" max="90" value="45" required></label><label>Rest days / വിശ്രമദിനങ്ങൾ<input name="restDays" maxlength="80" placeholder="Wednesday, Sunday"></label><label><input name="share" type="checkbox"> Include these training preferences in AI coach questions</label><button class="primary-btn" type="submit">Save profile</button><p id="profileStatus" role="status"></p></form>';q('#settingsView').append(preferences);
 const pf=q('#trainingProfile');pf.onsubmit=async e=>{e.preventDefault();const status=q('#profileStatus');if(!user){status.textContent='Sign in to save cloud preferences.';return;}const data=Object.fromEntries(new FormData(pf));try{await cloud.setProfile(data);status.textContent='Profile saved to your account.';}catch(e){status.textContent=e.message;}};
 const historyPanel=document.createElement('section');historyPanel.className='side-card cloud-history';historyPanel.innerHTML='<h3>Cloud workout history / പരിശീലന ചരിത്രം</h3><div id="cloudHistory">Sign in to view cloud workout history.</div>';q('#progressView').append(historyPanel);
 const note=document.createElement('p');note.className='media-credit';note.innerHTML='Position photographs: <a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noopener noreferrer">Free Exercise DB</a> (repository declares public domain; independent rights review pending). Full-motion licensed videos are not included.';
 q('#exercisesView').append(note);
 const coachNote=q('.trainer-note');if(coachNote)coachNote.textContent='AI coach requires cloud account and administrator configuration.';
 q('.coach-profile span:nth-child(2)')?.setAttribute('title','AI service requires account setup');
 q('.coach-bubble').textContent='I can help with workout plans, exercise form and nutrition. Sign in for AI coaching. Your questions are sent to the AI provider; avoid sharing unnecessary sensitive information.';
 const coachInfo=q('.coach-profile div:nth-child(2) span');if(coachInfo)coachInfo.textContent='AI coaching · sign in required';
 q('#coachInput').maxLength=1800;
 setLanguage(language);change();(async()=>{try{const returned=await cloud.completeGoogleSignIn();user=await cloud.currentUser();change();if(returned){message.textContent=user?'Signed in with Google.':'Google session could not be verified.';dialog.showModal();}}catch(e){message.textContent=e.message;dialog.showModal();}})();
}
