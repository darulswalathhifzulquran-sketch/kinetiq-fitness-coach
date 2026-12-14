import * as cloud from './cloud.js';
const source='https://raw.githubusercontent.com/RepDB/exercise-dataset/240f80216db18050f19d9cd8402ca126476d2b96/';
const media={
  "goblet-squat": {
    "start": "images/flat/db-goblet-squat-start.webp",
    "peak": "images/flat/db-goblet-squat-peak.webp"
  },
  "push-up": {
    "start": "images/flat/push-up-start.webp",
    "peak": "images/flat/push-up-peak.webp"
  },
  "barbell-deadlift": {
    "start": "images/flat/deadlift-start.webp",
    "peak": "images/flat/deadlift-peak.webp"
  },
  "one-arm-row": {
    "start": "images/flat/single-arm-db-row-start.webp",
    "peak": "images/flat/single-arm-db-row-peak.webp"
  },
  "front-plank": {
    "start": "images/flat/plank-main.webp",
    "peak": null
  },
  "reverse-lunge": {
    "start": "images/flat/bodyweight-reverse-lunge-start.webp",
    "peak": "images/flat/bodyweight-reverse-lunge-peak.webp"
  },
  "lat-pulldown": {
    "start": "images/flat/lat-pulldown-start.webp",
    "peak": "images/flat/lat-pulldown-peak.webp"
  },
  "mountain-climber": {
    "start": "images/flat/mountain-climbers-start.webp",
    "peak": "images/flat/mountain-climbers-peak.webp"
  },
  "barbell-bench": {
    "start": "images/flat/bench-press-start.webp",
    "peak": "images/flat/bench-press-peak.webp"
  },
  "lateral-raise": {
    "start": "images/flat/lateral-raise-start.webp",
    "peak": "images/flat/lateral-raise-peak.webp"
  },
  "hammer-curl": {
    "start": "images/flat/hammer-curl-start.webp",
    "peak": "images/flat/hammer-curl-peak.webp"
  },
  "dumbbell-shrug": {
    "start": "images/flat/db-shrug-start.webp",
    "peak": "images/flat/db-shrug-peak.webp"
  },
  "reverse-crunch": {
    "start": "images/flat/reverse-crunches-start.webp",
    "peak": "images/flat/reverse-crunches-peak.webp"
  },
  "calf-raise": {
    "start": "images/flat/bodyweight-calf-raise-start.webp",
    "peak": "images/flat/bodyweight-calf-raise-peak.webp"
  },
  "romanian-deadlift": {
    "start": "images/flat/dumbbell-romanian-deadlift-start.webp",
    "peak": "images/flat/dumbbell-romanian-deadlift-peak.webp"
  },
  "floor-press": {
    "start": "images/flat/dumbbell-floor-press-start.webp",
    "peak": "images/flat/dumbbell-floor-press-peak.webp"
  },
  "neck-isometric": {
    "start": "images/flat/isometric-neck-side-main.webp",
    "peak": null
  },
  "hip-flexor-stretch": {
    "start": "images/flat/kneeling-hip-flexor-stretch-main.webp",
    "peak": null
  },
  "incline-push-up": {
    "start": "images/flat/incline-push-ups-start.webp",
    "peak": "images/flat/incline-push-ups-peak.webp"
  },
  "close-grip-push-up": {
    "start": "images/flat/close-grip-push-ups-start.webp",
    "peak": "images/flat/close-grip-push-ups-peak.webp"
  },
  "decline-push-up": {
    "start": "images/flat/decline-push-up-start.webp",
    "peak": "images/flat/decline-push-up-peak.webp"
  },
  "pike-push-up": {
    "start": "images/flat/pike-push-ups-start.webp",
    "peak": "images/flat/pike-push-ups-peak.webp"
  },
  "archer-push-up": {
    "start": "images/flat/archer-push-ups-start.webp",
    "peak": "images/flat/archer-push-ups-peak.webp"
  },
  "db-shoulder-press": {
    "start": "images/flat/dumbbell-shoulder-press-start.webp",
    "peak": "images/flat/dumbbell-shoulder-press-peak.webp"
  },
  "db-reverse-fly": {
    "start": "images/flat/dumbbell-reverse-fly-start.webp",
    "peak": "images/flat/dumbbell-reverse-fly-peak.webp"
  },
  "db-curl": {
    "start": "images/flat/bicep-curl-start.webp",
    "peak": "images/flat/bicep-curl-peak.webp"
  },
  "db-reverse-curl": {
    "start": "images/flat/db-reverse-curl-start.webp",
    "peak": "images/flat/db-reverse-curl-peak.webp"
  },
  "db-wrist-curl": {
    "start": "images/flat/dumbbell-wrist-curl-start.webp",
    "peak": "images/flat/dumbbell-wrist-curl-peak.webp"
  },
  "db-wrist-extension": {
    "start": "images/flat/db-reverse-wrist-curl-start.webp",
    "peak": "images/flat/db-reverse-wrist-curl-peak.webp"
  },
  "farmer-carry": {
    "start": "images/flat/dumbbell-farmers-walk-main.webp",
    "peak": null
  },
  "db-triceps-extension": {
    "start": "images/flat/overhead-tricep-extension-start.webp",
    "peak": "images/flat/overhead-tricep-extension-peak.webp"
  },
  "db-arnold-press": {
    "start": "images/flat/arnold-press-start.webp",
    "peak": "images/flat/arnold-press-peak.webp"
  },
  "db-bent-row": {
    "start": "images/flat/bent-over-db-row-start.webp",
    "peak": "images/flat/bent-over-db-row-peak.webp"
  },
  "renegade-row": {
    "start": "images/flat/renegade-row-start.webp",
    "peak": "images/flat/renegade-row-peak.webp"
  },
  "dead-bug": {
    "start": "images/flat/dead-bug-start.webp",
    "peak": "images/flat/dead-bug-peak.webp"
  },
  "side-plank": {
    "start": "images/flat/side-plank-main.webp",
    "peak": null
  },
  "hollow-hold": {
    "start": "images/flat/hollow-body-hold-main.webp",
    "peak": null
  },
  "bicycle-crunch": {
    "start": "images/flat/bicycle-crunch-start.webp",
    "peak": "images/flat/bicycle-crunch-peak.webp"
  },
  "bird-dog": {
    "start": "images/flat/bird-dog-start.webp",
    "peak": "images/flat/bird-dog-peak.webp"
  },
  "bodyweight-squat": {
    "start": "images/flat/bodyweight-squat-start.webp",
    "peak": "images/flat/bodyweight-squat-peak.webp"
  },
  "glute-bridge": {
    "start": "images/flat/glute-bridge-start.webp",
    "peak": "images/flat/glute-bridge-peak.webp"
  },
  "single-leg-bridge": {
    "start": "images/flat/single-leg-glute-bridge-start.webp",
    "peak": "images/flat/single-leg-glute-bridge-peak.webp"
  },
  "split-squat": {
    "start": "images/flat/split-squat-start.webp",
    "peak": "images/flat/split-squat-peak.webp"
  },
  "db-split-squat": {
    "start": "images/flat/dumbbell-split-squat-start.webp",
    "peak": "images/flat/dumbbell-split-squat-peak.webp"
  },
  "db-bulgarian-squat": {
    "start": "images/flat/bulgarian-split-squat-start.webp",
    "peak": "images/flat/bulgarian-split-squat-peak.webp"
  },
  "db-single-leg-rdl": {
    "start": "images/flat/single-leg-romanian-deadlift-start.webp",
    "peak": "images/flat/single-leg-romanian-deadlift-peak.webp"
  },
  "db-calf-raise": {
    "start": "images/flat/dumbbell-calf-raise-start.webp",
    "peak": "images/flat/dumbbell-calf-raise-peak.webp"
  },
  "machine-chest-press": {
    "start": "images/flat/chest-press-machine-start.webp",
    "peak": "images/flat/chest-press-machine-peak.webp"
  },
  "machine-pec-deck": {
    "start": "images/flat/pec-deck-start.webp",
    "peak": "images/flat/pec-deck-peak.webp"
  },
  "machine-seated-row": {
    "start": "images/flat/seated-cable-row-start.webp",
    "peak": "images/flat/seated-cable-row-peak.webp"
  },
  "cable-face-pull": {
    "start": "images/flat/face-pull-start.webp",
    "peak": "images/flat/face-pull-peak.webp"
  },
  "cable-triceps-pushdown": {
    "start": "images/flat/tricep-pushdown-start.webp",
    "peak": "images/flat/tricep-pushdown-peak.webp"
  },
  "cable-curl": {
    "start": "images/flat/cable-curl-start.webp",
    "peak": "images/flat/cable-curl-peak.webp"
  },
  "cable-lateral-raise": {
    "start": "images/flat/cable-lateral-raise-start.webp",
    "peak": "images/flat/cable-lateral-raise-peak.webp"
  },
  "cable-crossover": {
    "start": "images/flat/cable-fly-start.webp",
    "peak": "images/flat/cable-fly-peak.webp"
  },
  "machine-shoulder-press": {
    "start": "images/flat/machine-shoulder-press-start.webp",
    "peak": "images/flat/machine-shoulder-press-peak.webp"
  },
  "machine-reverse-fly": {
    "start": "images/flat/machine-reverse-fly-start.webp",
    "peak": "images/flat/machine-reverse-fly-peak.webp"
  },
  "machine-assisted-pullup": {
    "start": "images/flat/assisted-pull-ups-start.webp",
    "peak": "images/flat/assisted-pull-ups-peak.webp"
  },
  "barbell-row": {
    "start": "images/flat/barbell-row-start.webp",
    "peak": "images/flat/barbell-row-peak.webp"
  },
  "barbell-incline-press": {
    "start": "images/flat/incline-bench-press-start.webp",
    "peak": "images/flat/incline-bench-press-peak.webp"
  },
  "barbell-overhead-press": {
    "start": "images/flat/ohp-start.webp",
    "peak": "images/flat/ohp-peak.webp"
  },
  "barbell-curl": {
    "start": "images/flat/barbell-curl-start.webp",
    "peak": "images/flat/barbell-curl-peak.webp"
  },
  "barbell-shrug": {
    "start": "images/flat/shrug-start.webp",
    "peak": "images/flat/shrug-peak.webp"
  },
  "leg-press": {
    "start": "images/flat/leg-press-start.webp",
    "peak": "images/flat/leg-press-peak.webp"
  },
  "leg-extension": {
    "start": "images/flat/leg-extension-start.webp",
    "peak": "images/flat/leg-extension-peak.webp"
  },
  "seated-leg-curl": {
    "start": "images/flat/seated-leg-curl-start.webp",
    "peak": "images/flat/seated-leg-curl-peak.webp"
  },
  "lying-leg-curl": {
    "start": "images/flat/leg-curl-start.webp",
    "peak": "images/flat/leg-curl-peak.webp"
  },
  "machine-calf-raise": {
    "start": "images/flat/machine-calf-raise-start.webp",
    "peak": "images/flat/machine-calf-raise-peak.webp"
  },
  "hack-squat": {
    "start": "images/flat/hack-squat-start.webp",
    "peak": "images/flat/hack-squat-peak.webp"
  },
  "barbell-squat": {
    "start": "images/flat/squat-start.webp",
    "peak": "images/flat/squat-peak.webp"
  },
  "barbell-rdl": {
    "start": "images/flat/romanian-deadlift-start.webp",
    "peak": "images/flat/romanian-deadlift-peak.webp"
  },
  "barbell-hip-thrust": {
    "start": "images/flat/hip-thrust-start.webp",
    "peak": "images/flat/hip-thrust-peak.webp"
  },
  "cable-crunch": {
    "start": "images/flat/cable-crunch-start.webp",
    "peak": "images/flat/cable-crunch-peak.webp"
  },
  "cable-pallof": {
    "start": "images/flat/cable-pallof-press-start.webp",
    "peak": "images/flat/cable-pallof-press-peak.webp"
  },
  "machine-ab-crunch": {
    "start": "images/flat/machine-seated-crunch-start.webp",
    "peak": "images/flat/machine-seated-crunch-peak.webp"
  },
  "barbell-rollout": {
    "start": "images/flat/barbell-ab-rollout-start.webp",
    "peak": "images/flat/barbell-ab-rollout-peak.webp"
  },
  "cat-cow": {
    "start": "images/flat/cat-cow-main.webp",
    "peak": null
  },
  "hip-90-90": {
    "start": "images/flat/90-90-switch-start.webp",
    "peak": "images/flat/90-90-switch-peak.webp"
  }
};
Object.assign(media,{"plank-shoulder-tap":{"start":"https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/plank-shoulder-tap/start.webp","peak":"https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/plank-shoulder-tap/end.webp","synthetic":true},"db-suitcase-carry":{"start":"https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/suitcase-carry/start.webp","peak":"https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/suitcase-carry/end.webp","synthetic":true},"barbell-landmine-rotation":{"start":"https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/landmine-rotation/start.webp","peak":"https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/landmine-rotation/end.webp","synthetic":true},"wall-slide":{"start":"https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/wall-slides/start.webp","peak":"https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/wall-slides/end.webp","synthetic":true},"scapular-push-up":{"start":"https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/scap-push-ups/start.webp","peak":"https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/scap-push-ups/end.webp","synthetic":true},"cable-woodchop":{"start":"https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/cable-woodchopper/start.webp","peak":"https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/cable-woodchopper/end.webp","synthetic":true}});
Object.assign(media,{"assisted-single-leg-squat":{start:"https://raw.githubusercontent.com/AlexMollard/Open-Exercise-Art/0f11ea4680746970e58b83448cdcdb64e4fc2793/png/supported-pistol-squat.png",peak:null,synthetic:true},"db-glute-bridge":{start:"https://raw.githubusercontent.com/AlexMollard/Open-Exercise-Art/0f11ea4680746970e58b83448cdcdb64e4fc2793/png/dumbbell-glute-bridge.png",peak:null,synthetic:true}});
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
const photo=(record,i)=>{const path=i===2&&record.peak?record.peak:record.start;return path.startsWith('https://')?path:source+path;};
export function decorateCards(){
 document.querySelectorAll('.exercise-card').forEach(card=>{
  const id=card.dataset.id, el=card.querySelector('.exercise-thumb');if(!el)return;
  const m=media[id];el.style.setProperty('--photo','none');el.style.backgroundImage='none';el.classList.add('specific-media');
  el.querySelectorAll('.thumb-person,.thumb-grid,.tiny-equipment,.specific-photo,.media-missing').forEach(x=>x.remove());
  if(m){const img=document.createElement('img');img.className='specific-photo';img.decoding='async';img.alt=card.querySelector('h3').textContent+' exercise illustration';img.loading='lazy';img.src=photo(m,1);img.onerror=()=>{img.remove();el.append(Object.assign(document.createElement('span'),{className:'media-missing',textContent:'Illustration unavailable'}));};el.prepend(img);}
  else {const info=document.createElement('div');info.className='media-missing';const title=document.createElement('strong');title.textContent=tr('Written form guide','വ്യായാമ നിർദ്ദേശം');const hint=document.createElement('small');hint.textContent=tr('Matching media unavailable · View form for instructions','ചിത്രം ലഭ്യമല്ല · നിർദ്ദേശങ്ങൾ കാണുക');info.append(title,hint);el.append(info);}
 });
}
export function stopDemo(){clearInterval(photoTimer);photoTimer=null;}
export function showDemo(ex){
 stopDemo();const panel=q('.modal-animation');if(!panel)return;
 panel.replaceChildren();const m=media[ex.id];
 if(m){
  const img=document.createElement('img');img.className='demo-photo';img.alt=ex.name+' exercise position';img.src=photo(m,1);panel.append(img);
  const controls=document.createElement('div');controls.className='demo-controls';const note=document.createElement('span');note.textContent=!m.peak?tr('Single position illustration','പോസിഷൻ ചിത്രം'):tr('Start / finish illustration playback · not full-motion video','തുടക്കവും അവസാനവും കാണിക്കുന്ന ചിത്രങ്ങൾ · പൂർണ വീഡിയോ അല്ല');
  controls.append(note);if(m.synthetic)note.textContent=tr('AI-created position illustration · not a form-verified video','AI ചിത്രീകരണം · പരിശോധിച്ച വീഡിയോ അല്ല');if(ex.id==='neck-isometric')note.textContent=tr('Side-resistance position illustrated; use written cues for other directions.','വശത്തേക്കുള്ള പ്രതിരോധം ചിത്രത്തിൽ; മറ്റു ദിശകൾക്ക് നിർദ്ദേശം വായിക്കുക.');
  if(Boolean(m.peak)){
   const btn=document.createElement('button');btn.className='light-btn';btn.textContent=tr('Play positions','ഡെമോ പ്ലേ ചെയ്യുക');let index=1;const preload=new Image();preload.src=photo(m,2);
   btn.onclick=()=>{if(photoTimer){stopDemo();btn.textContent=tr('Play sequence','ഡെമോ പ്ലേ ചെയ്യുക');return;}btn.textContent=tr('Pause','നിർത്തുക');photoTimer=setInterval(()=>{index=index===1?2:1;img.src=photo(m,index)},1500);};
   const frame=document.createElement('button');frame.className='light-btn';frame.type='button';frame.textContent=tr('Next position','അടുത്ത പോസിഷൻ');frame.onclick=()=>{stopDemo();btn.textContent=tr('Play positions','ഡെമോ പ്ലേ ചെയ്യുക');index=index===1?2:1;img.src=photo(m,index)};controls.append(btn,frame);
  }
  img.onerror=()=>{stopDemo();img.remove();controls.textContent=tr('Photo unavailable. Follow the written guidance.','ചിത്രം ലഭ്യമല്ല. നിർദ്ദേശങ്ങൾ വായിക്കുക.');};
  panel.append(controls);
 }else{const p=document.createElement('p');p.className='media-missing';p.textContent=tr('A matching illustration is not available yet. Follow the written instructions.','ഈ വ്യായാമത്തിന്റെ ചിത്രം പരിശോധിച്ച് ചേർക്കാനുണ്ട്. നിർദ്ദേശങ്ങൾ വായിക്കുക.');panel.append(p);}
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
 const note=document.createElement('p');note.className='media-credit';note.innerHTML='Exercise data by <a href="https://repdb.co/" target="_blank" rel="noopener noreferrer">RepDB (repdb.co)</a> · Free in-app illustrations with attribution. Selected additional illustrations: <a href="https://github.com/hitmanrepo/open-exercise-illustrations" target="_blank" rel="noopener noreferrer">Open Exercise Illustrations</a> (CC0, AI-created, not coach-reviewed). Additional still artwork: <a href="https://github.com/AlexMollard/Open-Exercise-Art" target="_blank" rel="noopener noreferrer">Open Exercise Art / Alex Mollard</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, unmodified. Two-position playback is not full-motion animation.';
 q('#exercisesView').append(note);
 const coachNote=q('.trainer-note');if(coachNote)coachNote.textContent='AI coach requires cloud account and administrator configuration.';
 q('.coach-profile span:nth-child(2)')?.setAttribute('title','AI service requires account setup');
 q('.coach-bubble').textContent='I can help with workout plans, exercise form and nutrition. Sign in for AI coaching. Your questions are sent to the AI provider; avoid sharing unnecessary sensitive information.';
 const coachInfo=q('.coach-profile div:nth-child(2) span');if(coachInfo)coachInfo.textContent='AI coaching · sign in required';
 q('#coachInput').maxLength=1800;
 setLanguage(language);change();(async()=>{try{const returned=await cloud.completeGoogleSignIn();user=await cloud.currentUser();change();if(returned){message.textContent=user?'Signed in with Google.':'Google session could not be verified.';dialog.showModal();}}catch(e){message.textContent=e.message;dialog.showModal();}})();
}
