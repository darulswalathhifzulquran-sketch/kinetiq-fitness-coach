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
];

const state = { currentView:'dashboard', category:'all', search:'', level:'all', equipment:'all', location:'all', plan:'build', nutrition:'build', selectedExercise: null };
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

function renderExercises() {
  const grid = $('#exerciseGrid');
  if (!grid) return;
  const filtered = exercises.filter(ex => {
    const matchesSearch = !state.search || `${ex.name} ${ex.muscle.join(' ')}`.toLowerCase().includes(state.search.toLowerCase());
    const matchesCategory = state.category === 'all' || ex.category === state.category;
    const matchesLevel = state.level === 'all' || ex.level === state.level;
    const matchesEquipment = state.equipment === 'all' || ex.equipment === state.equipment;
    const matchesLocation = state.location === 'all' || ex.location === state.location;
    return matchesSearch && matchesCategory && matchesLevel && matchesEquipment && matchesLocation;
  });
  if (!filtered.length) { grid.innerHTML = `<div class="empty-state"><strong>No exercises found</strong><span>Try another search or loosen one filter.</span></div>`; return; }
  grid.innerHTML = filtered.map(ex => `
    <article class="exercise-card" data-id="${ex.id}">
      <div class="exercise-thumb"><div class="thumb-grid"></div><span class="thumb-tag">${ex.level.toUpperCase()}</span><div class="thumb-person ${ex.type}"></div>${ex.equipment !== 'bodyweight' ? '<span class="tiny-equipment"></span>' : ''}</div>
      <div class="exercise-body"><h3>${ex.name}</h3><p>${ex.prescription} · ${ex.location === 'home' ? 'At home' : 'At gym'}</p><div class="exercise-foot"><div class="exercise-targets">${ex.muscle.slice(0,2).map(m => `<span>${m}</span>`).join('')}</div><button class="view-exercise" data-exercise="${ex.id}">View form ↗</button></div></div>
    </article>`).join('');
  $$('.view-exercise').forEach(btn => btn.addEventListener('click', () => openExercise(btn.dataset.exercise)));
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
  const figure = $('#motionFigure');
  figure.className = `motion-figure ${ex.type}`;
  const modal = $('#exerciseModal');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
}

function closeModal() { const modal = $('#exerciseModal'); modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); }
function showToast(plan) {
  $('#toastText').textContent = `${plan} is ready when you are.`;
  $('#toastStart').textContent = 'Start now';
  $('#toastStart').onclick = openWorkoutTimer;
  $('#workoutToast').classList.add('show');
}
function hideToast() { $('#workoutToast').classList.remove('show'); }

function openTrainer() { $('#trainerDrawer').classList.add('open'); $('#trainerDrawer').setAttribute('aria-hidden','false'); }
function closeTrainer() { $('#trainerDrawer').classList.remove('open'); $('#trainerDrawer').setAttribute('aria-hidden','true'); }

function bindEvents() {
  $$('.nav-item, .mobile-nav-item, [data-view]').forEach(button => {
    if (button.classList.contains('text-btn') || button.classList.contains('ghost-btn') || button.classList.contains('program-action') || button.classList.contains('small-link') || button.classList.contains('settings-link')) {
      button.addEventListener('click', () => setView(button.dataset.view));
    } else if (button.dataset.view) button.addEventListener('click', () => setView(button.dataset.view));
  });
  $$('.open-trainer').forEach(button => button.addEventListener('click', openTrainer));
  $$('.start-session').forEach(button => button.addEventListener('click', () => { closeModal(); showToast(button.dataset.plan || 'Workout session'); }));
  $('.search-toggle').addEventListener('click', () => { setView('exercises'); setTimeout(() => $('#exerciseSearch').focus(), 250); });
  $('.modal-close').addEventListener('click', closeModal);
  $('#exerciseModal').addEventListener('click', e => { if (e.target === $('#exerciseModal')) closeModal(); });
  $('.drawer-close').addEventListener('click', closeTrainer);
  $('#trainerDrawer').addEventListener('click', e => { if (e.target === $('#trainerDrawer')) closeTrainer(); });
  $('#toastClose').addEventListener('click', hideToast);
  $('#toastStart').addEventListener('click', () => { hideToast(); openWorkoutTimer(); });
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
  $$('.meal-check').forEach(btn => btn.addEventListener('click', () => { btn.textContent = btn.textContent.includes('Logged') ? '＋ Log meal' : '✓ Logged'; btn.classList.toggle('logged'); }));
}

function updatePlanCopy() {
  const copy = { build:['Foundations of strength','A simple, progressive path to stronger lifts and visible lean muscle — built for an intermediate lifter training 4 days each week.'], lose:['Cut with confidence','A balanced programme that combines strength and conditioning so you lose fat while keeping the muscle you have built.'], fitness:['Everyday athlete','Build stamina, mobility and full-body strength with varied sessions that keep training fresh and sustainable.'] }[state.plan];
  $('#planTitle').textContent = copy[0]; $('#planDescription').textContent = copy[1];
}
function updateNutrition() {
  const copy = { build:['2,450','Lean muscle fuel'], lose:['1,920','Fat loss fuel'], maintain:['2,180','Balanced daily fuel'] }[state.nutrition];
  $('#calorieValue').textContent = copy[0]; $('#calorieTitle').textContent = copy[1];
}
function sendCoachMessage(message) {
  if (!message.trim()) return;
  $('#coachInput').value = '';
  const user = $('#userBubble'); const reply = $('#coachReply');
  user.textContent = message; user.classList.remove('hidden');
  reply.textContent = message.toLowerCase().includes('eat') ? 'Aim for a protein source at every meal, add a colourful plant food, then adjust portions to your goal. I have added your menu to Nutrition.' : message.toLowerCase().includes('squat') ? 'Try a slower 3-second lowering phase. Keep your full foot grounded and let your knees track over your second toe.' : 'Start with 3 strength sessions, one mobility day, and a protein target you can repeat. I can adjust the plan as your week changes.';
  reply.classList.add('hidden'); setTimeout(() => reply.classList.remove('hidden'), 450);
  $('.chat-area').scrollTop = $('.chat-area').scrollHeight;
}
function openWorkoutTimer() {
  const toast = $('#workoutToast'); $('#toastText').textContent = 'Warm-up first · 38 minutes planned.'; $('#toastStart').textContent = 'Pause'; toast.classList.add('show');
  let seconds = 0; const old = window.workoutInterval; if (old) clearInterval(old); window.workoutInterval = setInterval(() => { seconds += 1; const mins = String(Math.floor(seconds / 60)).padStart(2,'0'); const secs = String(seconds % 60).padStart(2,'0'); $('#toastText').textContent = `Session in progress · ${mins}:${secs}`; }, 1000);
  $('#toastStart').onclick = () => { clearInterval(window.workoutInterval); $('#toastText').textContent = 'Great work. Session saved to Progress.'; $('#toastStart').textContent = 'Done'; $('#toastStart').onclick = hideToast; };
}

renderExercises(); bindEvents();
