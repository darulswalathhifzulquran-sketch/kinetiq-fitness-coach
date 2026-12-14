import {decorateCards,showDemo,stopDemo,installIntegration,realCoach,saveCloudSession,signedIn} from './integration.js';
const exercises = [
  { id:'goblet-squat', name:'Goblet squat', category:'lower', level:'beginner', equipment:'dumbbell', location:'home', muscle:['Quads','Glutes','Core'], prescription:'4 sets × 10–12 reps', sets:'4', reps:'10–12', rest:'90 sec', type:'squat', description:'A knee-dominant lower body movement that builds strong, balanced legs.', cue:'Keep your chest tall and drive through the whole foot.' },
  { id:'push-up', name:'Push-up', category:'upper', level:'beginner', equipment:'bodyweight', location:'home', muscle:['Chest','Triceps','Core'], prescription:'3 sets × 8–15 reps', sets:'3', reps:'8–15', rest:'60 sec', type:'push', description:'The classic upper-body press for a strong chest, arms and braced trunk.', cue:'Create one straight line from your head to your heels.' },
  { id:'barbell-deadlift', name:'Barbell deadlift', category:'lower', level:'advanced', equipment:'barbell', location:'gym', muscle:['Hamstrings','Glutes','Back'], prescription:'5 sets × 4–6 reps', sets:'5', reps:'4–6', rest:'150 sec', type:'deadlift', description:'A full-body hinge that develops posterior-chain strength and confidence.', cue:'Push the floor away while keeping the bar close to your legs.' },
  { id:'one-arm-row', name:'One-arm dumbbell row', category:'upper', level:'intermediate', equipment:'dumbbell', location:'home', muscle:['Lats','Biceps','Core'], prescription:'4 sets × 8–10 reps', sets:'4', reps:'8–10', rest:'90 sec', type:'row', description:'Build a wider, stronger back with a supported single-arm pull.', cue:'Pull your elbow toward your hip, not toward your shoulder.' },
  { id:'front-plank', name:'Front plank', category:'core', level:'beginner', equipment:'bodyweight', location:'home', muscle:['Core','Shoulders'], prescription:'3 sets × 30–45 sec', sets:'3', reps:'30–45s', rest:'45 sec', type:'plank', description:'An anti-extension core hold that teaches you to own your midline.', cue:'Squeeze glutes and ribs down; breathe slowly behind the brace.' },
  { id:'reverse-lunge', name:'Reverse lunge', category:'lower', level:'intermediate', equipment:'bodyweight', location:'home', muscle:['Glutes','Quads','Balance'], prescription:'3 sets × 10 / side', sets:'3', reps:'10 / side', rest:'75 sec', type:'lunge', description:'A joint-friendly single-leg pattern for stable hips and powerful legs.', cue:'Step back softly and keep the front knee tracking over your toes.' },
  { id:'lat-pulldown', name:'Lat pulldown', category:'upper', level:'intermediate', equipment:'machine', location:'gym', muscle:['Lats','Biceps','Upper back'], prescription:'4 sets × 10–12 reps', sets:'4', reps:'10–12', rest:'90 sec', type:'pull', description:'A supported vertical pull to build your back and improve shoulder control.', cue:'Lead with your elbows and pause when the bar reaches your chest.' },
  { id:'mountain-climber', name:'Mountain climber', category:'core', level:'advanced', equipment:'bodyweight', location:'home', muscle:['Core','Hip flexors','Shoulders'], prescription:'4 sets × 30 sec', sets:'4', reps:'30 sec', rest:'45 sec', type:'plank', description:'A dynamic core drill that raises your heart rate without equipment.', cue:'Keep shoulders stacked above hands while your legs move quickly.' },
  { id:'barbell-bench', name:'Barbell bench press', category:'upper', level:'advanced', equipment:'barbell', location:'gym', muscle:['Chest','Triceps','Shoulders'], prescription:'4 sets × 6–8 reps', sets:'4', reps:'6–8', rest:'120 sec', type:'push', description:'A progressive horizontal press for upper-body strength and muscle.', cue:'Pull your shoulder blades down and back before unracking.' },
  { id:'lateral-raise', name:'Dumbbell lateral raise', category:'upper', level:'beginner', equipment:'dumbbell', location:'home', muscle:['Side delts','Shoulders'], sets:'3', reps:'12–20', rest:'60 sec', type:'row', description:'Shoulder-width accessory. Use a light weight that allows strict control.', cue:'Raise the arms out to the sides with soft elbows, stop near shoulder height and lower slowly.', prescription:'3 sets × 12–20' },
  { id:'hammer-curl', name:'Hammer curl', category:'upper', level:'beginner', equipment:'dumbbell', location:'home', muscle:['Forearms','Biceps'], sets:'3', reps:'10–15', rest:'60 sec', type:'row', description:'Neutral-grip elbow flexion for the brachialis and brachioradialis.', cue:'Keep palms facing each other and elbows close to the body. Avoid swinging.', prescription:'3 sets × 10–15' },
  { id:'dumbbell-shrug', name:'Dumbbell shrug', category:'upper', level:'beginner', equipment:'dumbbell', location:'home', muscle:['Upper traps','Grip'], sets:'3', reps:'12–20', rest:'60 sec', type:'row', description:'Upper-trapezius accessory for shoulder elevation.', cue:'Raise shoulders straight upward, pause and lower. Do not roll the shoulders.', prescription:'3 sets × 12–20' },
  { id:'reverse-crunch', name:'Reverse crunch', category:'core', level:'beginner', equipment:'bodyweight', location:'home', muscle:['Abs','Core'], sets:'3', reps:'10–15', rest:'45 sec', type:'plank', description:'Controlled abdominal exercise with posterior pelvic tilt.', cue:'Bring bent knees toward your chest and gently curl your pelvis off the floor without swinging.', prescription:'3 sets × 10–15' },
  { id:'calf-raise', name:'Standing calf raise', category:'lower', level:'beginner', equipment:'bodyweight', location:'home', muscle:['Calves'], sets:'3', reps:'15–25', rest:'60 sec', type:'squat', description:'Ankle plantar flexion for calf strength.', cue:'Use a wall for balance, rise onto the balls of the feet, pause, then lower under control.', prescription:'3 sets × 15–25' },
  { id:'romanian-deadlift', name:'Dumbbell Romanian deadlift', category:'lower', level:'intermediate', equipment:'dumbbell', location:'home', muscle:['Hamstrings','Glutes','Back'], sets:'3', reps:'10–15', rest:'90 sec', type:'deadlift', description:'Hip-hinge exercise for the posterior chain.', cue:'Keep knees softly bent, push hips back and keep dumbbells close. Stop before your back rounds.', prescription:'3 sets × 10–15' },
  { id:'floor-press', name:'Dumbbell floor press', category:'upper', level:'beginner', equipment:'dumbbell', location:'home', muscle:['Chest','Triceps','Front delts'], sets:'3', reps:'8–15', rest:'90 sec', type:'push', description:'Horizontal press with the floor limiting shoulder extension.', cue:'Lie on your back, lower elbows gently to the floor, then press without bouncing.', prescription:'3 sets × 8–15' },
  { id:'neck-isometric', name:'Gentle neck isometrics', category:'upper', level:'beginner', equipment:'bodyweight', location:'home', muscle:['Neck'], sets:'2', reps:'5 sec / direction', rest:'45 sec', type:'plank', description:'Gentle neck-strengthening drill, not a guaranteed neck-bulking exercise.', cue:'Keep head neutral. Use your palm for light resistance front, back and each side. No movement or breath holding. Stop for pain or dizziness.', prescription:'2 sets × 5 sec / direction' },
  { id:'shoulder-circles', name:'Shoulder circles', category:'mobility', level:'beginner', equipment:'bodyweight', location:'home', muscle:['Shoulders','Upper back'], prescription:'2 sets × 10 / direction', sets:'2', reps:'10 / direction', rest:'30 sec', type:'pull', description:'A gentle shoulder warm-up to explore a comfortable range of motion.', cue:'Move slowly and keep your ribs stacked over your hips.' },
  { id:'hip-flexor-stretch', name:'Half-kneeling hip stretch', category:'mobility', level:'beginner', equipment:'bodyweight', location:'home', muscle:['Hip flexors','Glutes'], prescription:'2 sets × 30 sec / side', sets:'2', reps:'30 sec / side', rest:'30 sec', type:'lunge', description:'A controlled stretch for the front of the hip after sitting or training.', cue:'Tuck the pelvis gently and avoid arching your lower back.' },
];

const sessionKey = 'kinetiq-sessions-v1';
function loadSessions() {
  try {
    const current = JSON.parse(localStorage.getItem(sessionKey) || '[]');
    const previous = JSON.parse(localStorage.getItem('kinetiq.sessions.v1') || '[]');
    const entries = [...(Array.isArray(previous) ? previous : []), ...(Array.isArray(current) ? current : [])];
    const seen = new Set();
    return entries.filter(item => item && Number.isFinite(item.seconds) && !Number.isNaN(Date.parse(item.endedAt || item.date))).map(item => ({ plan:item.plan || 'Workout session', seconds:item.seconds, endedAt:item.endedAt || item.date })).filter(item => {
      const key = `${item.endedAt}|${item.seconds}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  } catch { return []; }
}
const state = { currentView:'dashboard', category:'all', search:'', level:'all', equipment:'all', location:'all', plan:'build', nutrition:'build', selectedExercise: null, sessionPlan:'Workout session', sessions:loadSessions() };
const $ = (selector, scope=document) => scope.querySelector(selector);
const $$ = (selector, scope=document) => [...scope.querySelectorAll(selector)];

function setView(view) {
  state.currentView = view;
  $$('.view').forEach(section => section.classList.toggle('active-view', section.id === `${view}View`));
  $$('.nav-item, .mobile-nav-item').forEach(item => item.classList.toggle('active', item.dataset.view === view));
  const crumb = view.charAt(0).toUpperCase() + view.slice(1);
  $('#breadcrumbCurrent').textContent = crumb;
  window.scrollTo({ top:0, behavior:'smooth' });
}

function resetExerciseFilters(){
 state.search='';state.category='all';state.level='all';state.equipment='all';state.location='all';
 $('#exerciseSearch').value='';for(const id of ['#levelFilter','#equipmentFilter','#locationFilter'])$(id).value='all';
 $$('.category-tab').forEach(t=>t.classList.toggle('active',t.dataset.category==='all'));renderExercises();
}
function renderExercises() {
  const grid = $('#exerciseGrid');
  if (!grid) return;
  $$('.category-tab').forEach(tab => {
    const count = tab.dataset.category === 'all' ? exercises.length : exercises.filter(ex => ex.category === tab.dataset.category).length;
    const label = $('span', tab);
    if (label) label.textContent = count;
  });
  const navCount = $('.nav-count');
  if (navCount) navCount.textContent = exercises.length;
  const filtered = exercises.filter(ex => {
    const matchesSearch = !state.search || `${ex.name} ${ex.muscle.join(' ')}`.toLowerCase().includes(state.search.toLowerCase());
    const matchesCategory = state.category === 'all' || ex.category === state.category;
    const matchesLevel = state.level === 'all' || ex.level === state.level;
    const matchesEquipment = state.equipment === 'all' || ex.equipment === state.equipment;
    const matchesLocation = state.location === 'all' || ex.location === state.location;
    return matchesSearch && matchesCategory && matchesLevel && matchesEquipment && matchesLocation;
  });
  if (!filtered.length) { grid.innerHTML = `<div class="empty-state"><strong>No matching exercises</strong><span>Try another search or clear your filters.</span><button type="button" class="primary-btn" id="resetExerciseFilters">Reset filters</button></div>`; $('#resetExerciseFilters').onclick=resetExerciseFilters; return; }
  grid.innerHTML = filtered.map(ex => `
    <article class="exercise-card" data-id="${ex.id}">
      <div class="exercise-thumb"><div class="thumb-grid"></div><span class="thumb-tag">${ex.level.toUpperCase()}</span><div class="thumb-person ${ex.type}"></div>${ex.equipment !== 'bodyweight' ? '<span class="tiny-equipment"></span>' : ''}</div>
      <div class="exercise-body"><h3>${ex.name}</h3><p>${ex.prescription} · ${ex.location === 'home' ? 'At home' : 'At gym'}</p><div class="exercise-foot"><div class="exercise-targets">${ex.muscle.slice(0,2).map(m => `<span>${m}</span>`).join('')}</div><button class="view-exercise" data-exercise="${ex.id}">View form ↗</button></div></div>
    </article>`).join('');
  $$('.view-exercise').forEach(btn => btn.addEventListener('click', () => openExercise(btn.dataset.exercise))); decorateCards();
}

function openExercise(id) {
  const ex = exercises.find(item => item.id === id);
  if (!ex) return;
  state.selectedExercise = ex;
  $('#modalLevel').textContent = ex.level.toUpperCase();
  $('#modalTitle').textContent = ex.name;
  $('#modalDescription').textContent = ex.description;
  $('#modalSets').textContent = ex.sets;
  $('#modalReps').textContent = ex.reps;
  $('#modalRest').textContent = ex.rest;
  $('#modalTargets').innerHTML = ex.muscle.map(m => `<span>${m}</span>`).join('');
  $('#modalCue').textContent = ex.cue;
  $('.modal-start').dataset.plan = ex.name;
  showDemo(ex);
  const modal = $('#exerciseModal');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
}

function closeModal() { stopDemo(); const modal = $('#exerciseModal'); modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); }
function showToast(plan) {
  hideToast();
  state.sessionPlan = plan;
  $('#toastText').textContent = `${plan} is ready when you are.`;
  $('#toastStart').textContent = 'Start now';
  $('#toastStart').onclick = openWorkoutTimer;
  $('#workoutToast').classList.add('show');
}
function hideToast() {
  $('#workoutToast').classList.remove('show');
  clearInterval(window.workoutInterval);
  window.workoutInterval = null;
}

function renderProgress() {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
  const week = state.sessions.filter(item => new Date(item.endedAt) >= start && new Date(item.endedAt) <= now);
  const count = week.length;
  const percent = Math.min(100, Math.round(count / 4 * 100));
  $('#weeklyPercent').innerHTML = `${percent}<small>%</small>`;
  $('#weeklyRing').style.background = `conic-gradient(var(--lime) 0 ${percent}%, #252a2d ${percent}% 100%)`;
  $('#weeklySessions').textContent = count ? `${count} of 4 sessions` : 'No sessions logged';
  $('#weeklyDescription').textContent = count ? 'completed this week' : 'Begin your first workout';
  $('#weeklyMilestone').textContent = count >= 4 ? 'Weekly goal complete' : count ? `${4 - count} to your weekly goal` : 'Your first session';
  $('#weeklyBars').innerHTML = Array.from({length:4}, (_, index) => `<i class="${index < count ? 'done' : ''}"></i>`).join('');
  $('#weeklyCount').textContent = count ? `${count} / 4` : '—';
  const total = week.reduce((sum, item) => sum + item.seconds, 0);
  $('#trainingTime').textContent = total ? total >= 3600 ? `${Math.floor(total / 3600)}h ${Math.floor(total % 3600 / 60)}m` : `${Math.floor(total / 60)}m ${String(total % 60).padStart(2,'0')}s` : '—';

  const days = new Set(state.sessions.map(item => new Date(item.endedAt).toDateString()));
  let streak = 0;
  const day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!days.has(day.toDateString())) day.setDate(day.getDate() - 1);
  while (days.has(day.toDateString())) { streak++; day.setDate(day.getDate() - 1); }
  $('#streakTitle').textContent = streak ? `${streak} day streak` : 'Start your streak';
  $('#streakSubtitle').textContent = streak ? 'Keep your momentum' : 'Your first session starts here';
  $$('.streak-dots i').forEach((dot, index) => dot.classList.toggle('today', index < Math.min(streak, 7)));

  $('#progressEmpty').classList.toggle('hidden', state.sessions.length > 0);
  $('#progressHistory').classList.toggle('hidden', state.sessions.length === 0);
  $('#historyTotal').textContent = `${state.sessions.length} total`;
  const history = $('#sessionHistory');
  history.replaceChildren();
  state.sessions.slice().reverse().forEach(item => {
    const row = document.createElement('div');
    row.className = 'history-row';
    const copy = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = item.plan;
    const date = document.createElement('span');
    date.textContent = new Intl.DateTimeFormat('en-IN', { dateStyle:'medium', timeStyle:'short' }).format(new Date(item.endedAt));
    copy.append(title, date);
    const duration = document.createElement('b');
    duration.textContent = `${Math.floor(item.seconds / 60)}m ${String(item.seconds % 60).padStart(2,'0')}s`;
    row.append(copy, duration);
    history.append(row);
  });
}

function openTrainer() { $('#trainerDrawer').classList.add('open'); $('#trainerDrawer').setAttribute('aria-hidden','false'); $('#coachInput').focus(); }
function closeTrainer() { $('#trainerDrawer').classList.remove('open'); $('#trainerDrawer').setAttribute('aria-hidden','true'); }

function bindEvents() {
  $$('[data-view]').forEach(button => button.addEventListener('click', () => setView(button.dataset.view)));
  $$('.open-trainer').forEach(button => button.addEventListener('click', openTrainer));
  $$('.start-session').forEach(button => button.addEventListener('click', () => { closeModal(); showToast(button.dataset.plan || 'Workout session'); }));
  $('.search-toggle').addEventListener('click', () => { setView('exercises'); setTimeout(() => $('#exerciseSearch').focus(), 250); });
  $('.modal-close').addEventListener('click', closeModal);
  $('#exerciseModal').addEventListener('click', e => { if (e.target === $('#exerciseModal')) closeModal(); });
  $('.drawer-close').addEventListener('click', closeTrainer);
  $('#trainerDrawer').addEventListener('click', e => { if (e.target === $('#trainerDrawer')) closeTrainer(); });
  $('#toastClose').addEventListener('click', hideToast);
  $$('.more-btn').forEach(button => button.addEventListener('click', () => setView('settings')));
 $('.notification-btn')?.addEventListener('click',()=>{const panel=document.getElementById('kinetiqNotifications');if(panel){panel.remove();return;}const box=document.createElement('div');box.id='kinetiqNotifications';box.setAttribute('role','status');box.textContent='No new notifications.';Object.assign(box.style,{position:'fixed',top:'64px',right:'16px',padding:'16px',background:'#1d2024',color:'#f3f1ed',border:'1px solid #404646',borderRadius:'10px',zIndex:'50'});document.body.append(box);setTimeout(()=>box.remove(),5000);});
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeTrainer(); hideToast(); } });
  $('#exerciseSearch').addEventListener('input', e => { state.search = e.target.value; renderExercises(); });
  $('#levelFilter').addEventListener('change', e => { state.level = e.target.value; renderExercises(); });
  $('#equipmentFilter').addEventListener('change', e => { state.equipment = e.target.value; renderExercises(); });
  $('#locationFilter').addEventListener('change', e => { state.location = e.target.value; renderExercises(); });
  $$('.category-tab').forEach(tab => tab.addEventListener('click', () => { state.category = tab.dataset.category; $$('.category-tab').forEach(t => t.classList.toggle('active', t === tab)); renderExercises(); }));
  $$('.goal-btn').forEach(btn => btn.addEventListener('click', () => { $$('.goal-btn').forEach(b => b.classList.toggle('active', b === btn)); state.plan = btn.dataset.goal; updatePlanCopy(); }));
  $$('.nutrition-goal').forEach(btn => btn.addEventListener('click', () => { $$('.nutrition-goal').forEach(b => b.classList.toggle('active', b === btn)); state.nutrition = btn.dataset.nutrition; updateNutrition(); }));
  $$('.toggle').forEach(toggle => toggle.addEventListener('click', () => toggle.classList.toggle('on')));
  $$('.quick-prompts button').forEach(btn => btn.addEventListener('click', () => sendCoachMessage(btn.textContent)));
  $('#sendCoach').addEventListener('click', () => sendCoachMessage($('#coachInput').value));
  $('#coachInput').addEventListener('keydown', e => { if (e.key === 'Enter') sendCoachMessage(e.target.value); });
  $$('.meal-check').forEach(btn => btn.addEventListener('click', () => { const selected = btn.classList.toggle('logged'); btn.textContent = selected ? '✓ Selected' : '＋ Select idea'; }));
}

function updatePlanCopy() {
  const copy = { build:['Foundations of strength','A simple, progressive path to stronger lifts and visible lean muscle — built for an intermediate lifter training 4 days each week.'], lose:['Cut with confidence','A balanced programme that combines strength and conditioning so you lose fat while keeping the muscle you have built.'], fitness:['Everyday athlete','Build stamina, mobility and full-body strength with varied sessions that keep training fresh and sustainable.'] }[state.plan];
  $('#planTitle').textContent = copy[0]; $('#planDescription').textContent = copy[1];
}
function updateNutrition() {
  const copy = { build:['—','Lean muscle fuel'], lose:['—','Fat loss fuel'], maintain:['—','Balanced daily fuel'] }[state.nutrition];
  $('#calorieValue').textContent = copy[0]; $('#calorieTitle').textContent = copy[1];
}
async function sendCoachMessage(message) {
 if(!message.trim()||$('#sendCoach').disabled)return;
 $('#coachInput').value=''; const chat=$('.chat-area'); const question=document.createElement('div');question.className='chat-bubble user-bubble';question.textContent=message;chat.append(question);const reply=document.createElement('div');reply.className='chat-bubble coach-bubble';reply.textContent='Connecting to your coach…';chat.append(reply);$('#sendCoach').disabled=true;chat.scrollTop=chat.scrollHeight;
 try{reply.textContent=await realCoach(message)}catch(e){reply.textContent=e.message;}finally{$('#sendCoach').disabled=false;chat.scrollTop=chat.scrollHeight;}
}
function openWorkoutTimer() {
 const toast=$('#workoutToast');clearInterval(window.workoutInterval);
 $('#toastText').textContent='Session in progress';$('#toastStart').textContent='Finish';toast.classList.add('show');
 const start=Date.now(), owner=signedIn(), plan=state.sessionPlan;
 window.workoutInterval=setInterval(()=>{const seconds=Math.floor((Date.now()-start)/1000);$('#toastText').textContent='Session in progress · '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');},1000);
 $('#toastStart').onclick=async()=>{clearInterval(window.workoutInterval);window.workoutInterval=null;const seconds=Math.min(86400,Math.floor((Date.now()-start)/1000));$('#toastStart').disabled=true;
 try{if(seconds>0){const entry={date:new Date().toISOString(),seconds};if(owner){const saved=await saveCloudSession(entry,owner);$('#toastText').textContent=saved?'Session saved to your cloud account.':'Cloud save failed. Session was not saved.';}else{state.sessions.push({plan,seconds,endedAt:entry.date});localStorage.setItem(sessionKey,JSON.stringify(state.sessions));renderProgress();$('#toastText').textContent='Guest session saved on this device.';}}else{$('#toastText').textContent='Session ended.';}}catch{$('#toastText').textContent='Session could not be saved.';}finally{$('#toastStart').disabled=false;$('#toastStart').textContent='Done';$('#toastStart').onclick=hideToast;}};
}


function initRoutineBuilder(){
 const level=$('#routineLevel'),mode=$('#routineMode'),target=$('#routineDays');if(!level||!mode||!target)return;
 const catalog={
 bodyweight:{upper:['push-up','front-plank','shoulder-circles'],lower:['reverse-lunge','calf-raise','reverse-crunch'],full:['push-up','reverse-lunge','front-plank','calf-raise'],recovery:['shoulder-circles','hip-flexor-stretch']},
 dumbbell:{upper:['floor-press','one-arm-row','lateral-raise','hammer-curl','dumbbell-shrug'],lower:['goblet-squat','romanian-deadlift','calf-raise','reverse-crunch'],full:['goblet-squat','floor-press','one-arm-row','front-plank'],recovery:['shoulder-circles','hip-flexor-stretch']},
 gym:{upper:['barbell-bench','lat-pulldown','one-arm-row','lateral-raise','hammer-curl'],lower:['goblet-squat','romanian-deadlift','calf-raise','reverse-crunch'],full:['goblet-squat','floor-press','lat-pulldown','front-plank'],recovery:['shoulder-circles','hip-flexor-stretch']}
 };
 function render(){
 const type=mode.value,lv=level.value,c=catalog[type];if(!c)return;
 const upper=lv==='beginner'&&type==='gym'?catalog.dumbbell.upper:c.upper;
 const days=lv==='beginner'?[['Monday','Full body',c.full],['Tuesday','Mobility',c.recovery],['Thursday','Full body',c.full],['Friday','Mobility',c.recovery],['Saturday','Full body',c.full]]:[['Monday','Upper body',upper],['Tuesday','Lower body',c.lower],['Thursday','Upper body',upper],['Friday','Lower body',c.lower],['Saturday','Full body',c.full]];
 const bodyweightNote=type==='bodyweight'?' No-equipment training has limited pulling resistance for back and forearm growth.':'';
 const sets=lv==='beginner'?2:lv==='intermediate'?3:4;
 target.innerHTML='<p>Warm up 5 minutes. Finish with 2–3 minutes of easy movement. Use controlled form; stop with 1–3 good reps remaining. Rest days: Wednesday & Sunday.'+bodyweightNote+'</p>'+days.map(([day,title,ids])=>{
 const recovery=title==='Mobility';const rows=ids.map(id=>{const ex=exercises.find(e=>e.id===id);if(!ex)return '';const n=recovery?2:sets;return '<div class="routine-ex"><strong>'+ex.name+'</strong><small>'+n+' × '+ex.reps+' · rest '+ex.rest+'</small><button type="button" data-routine-ex="'+ex.id+'">View form ↗</button></div>'}).join('');
 return '<article class="routine-day"><h3>'+day+' · '+title+'</h3>'+rows+'<button type="button" class="primary-btn" data-routine-day="'+day+' '+title+'">Start session timer</button></article>';
 }).join('');
 target.querySelectorAll('[data-routine-ex]').forEach(b=>b.onclick=()=>openExercise(b.dataset.routineEx));
 target.querySelectorAll('[data-routine-day]').forEach(b=>b.onclick=()=>showToast(b.dataset.routineDay));
 }
 level.addEventListener('change',render);mode.addEventListener('change',render);render();
}

const todayLabel = $('#todayLabel');
if (todayLabel) todayLabel.textContent = new Intl.DateTimeFormat('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' }).format(new Date()).toUpperCase();
try{bindEvents();}catch(e){console.error('Navigation initialization failed',e);}
try{resetExerciseFilters();}catch(e){console.error('Exercise library initialization failed',e);}
try{renderProgress();}catch(e){console.error('Progress initialization failed',e);}
try{initRoutineBuilder();}catch(e){console.error('Workout plan initialization failed',e);}
try{installIntegration();}catch(e){console.error('Account initialization failed',e);const n=document.getElementById('authMessage');if(n)n.textContent='Account initialization failed. Please reload the app or contact support.';}
