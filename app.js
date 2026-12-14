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

exercises.push(...[
 {
  "id": "incline-push-up",
  "name": "Incline push-up",
  "category": "upper",
  "level": "beginner",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Chest",
   "Triceps",
   "Front delts"
  ],
  "sets": "2–3",
  "reps": "8–15",
  "rest": "60 sec",
  "type": "push",
  "description": "Targets Chest, Triceps, Front delts. Use an appropriate load and pain-free range.",
  "cue": "Place hands on a stable raised surface. Keep body straight and lower chest toward the support.",
  "prescription": "2–3 sets × 8–15"
 },
 {
  "id": "close-grip-push-up",
  "name": "Close-grip push-up",
  "category": "upper",
  "level": "intermediate",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Triceps",
   "Chest"
  ],
  "sets": "3",
  "reps": "8–15",
  "rest": "75 sec",
  "type": "push",
  "description": "Targets Triceps, Chest. Use an appropriate load and pain-free range.",
  "cue": "Place hands slightly inside shoulder width. Keep elbows close and lower under control.",
  "prescription": "3 sets × 8–15"
 },
 {
  "id": "decline-push-up",
  "name": "Feet-elevated push-up",
  "category": "upper",
  "level": "advanced",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Upper chest",
   "Front delts",
   "Triceps"
  ],
  "sets": "3",
  "reps": "6–12",
  "rest": "90 sec",
  "type": "push",
  "description": "Targets Upper chest, Front delts, Triceps. Use an appropriate load and pain-free range.",
  "cue": "Place feet on a stable low platform. Brace the trunk and lower chest without sagging hips.",
  "prescription": "3 sets × 6–12"
 },
 {
  "id": "pike-push-up",
  "name": "Pike push-up",
  "category": "upper",
  "level": "intermediate",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Shoulders",
   "Triceps"
  ],
  "sets": "3",
  "reps": "6–12",
  "rest": "90 sec",
  "type": "push",
  "description": "Targets Shoulders, Triceps. Use an appropriate load and pain-free range.",
  "cue": "Raise hips into an inverted V. Lower head toward the floor between hands and press back.",
  "prescription": "3 sets × 6–12"
 },
 {
  "id": "archer-push-up",
  "name": "Archer push-up",
  "category": "upper",
  "level": "advanced",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Chest",
   "Triceps"
  ],
  "sets": "3",
  "reps": "5–8 / side",
  "rest": "120 sec",
  "type": "push",
  "description": "Targets Chest, Triceps. Use an appropriate load and pain-free range.",
  "cue": "Use a wide hand position and shift toward one bent arm while the other extends. Keep motion pain-free.",
  "prescription": "3 sets × 5–8 / side"
 },
 {
  "id": "prone-y-raise",
  "name": "Prone Y raise",
  "category": "upper",
  "level": "beginner",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Lower traps",
   "Rear delts",
   "Upper back"
  ],
  "sets": "2–3",
  "reps": "10–15",
  "rest": "45 sec",
  "type": "row",
  "description": "Targets Lower traps, Rear delts, Upper back. Use an appropriate load and pain-free range.",
  "cue": "Lie face down and lift arms in a Y shape with thumbs up. Avoid arching the lower back.",
  "prescription": "2–3 sets × 10–15"
 },
 {
  "id": "prone-w-raise",
  "name": "Prone W raise",
  "category": "upper",
  "level": "beginner",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Rhomboids",
   "Rear delts",
   "Upper back"
  ],
  "sets": "2–3",
  "reps": "10–15",
  "rest": "45 sec",
  "type": "row",
  "description": "Targets Rhomboids, Rear delts, Upper back. Use an appropriate load and pain-free range.",
  "cue": "Lie face down, bend elbows into a W and lift gently while drawing shoulder blades together.",
  "prescription": "2–3 sets × 10–15"
 },
 {
  "id": "reverse-snow-angel",
  "name": "Reverse snow angel",
  "category": "upper",
  "level": "intermediate",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Upper back",
   "Rear delts",
   "Lower traps"
  ],
  "sets": "3",
  "reps": "10–15",
  "rest": "45 sec",
  "type": "row",
  "description": "Targets Upper back, Rear delts, Lower traps. Use an appropriate load and pain-free range.",
  "cue": "Lie prone and sweep raised arms from hips toward overhead within a comfortable range.",
  "prescription": "3 sets × 10–15"
 },
 {
  "id": "scapular-push-up",
  "name": "Scapular push-up",
  "category": "upper",
  "level": "beginner",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Serratus anterior",
   "Shoulders"
  ],
  "sets": "2–3",
  "reps": "10–15",
  "rest": "45 sec",
  "type": "push",
  "description": "Targets Serratus anterior, Shoulders. Use an appropriate load and pain-free range.",
  "cue": "Keep elbows straight and move only the shoulder blades apart and together in a plank.",
  "prescription": "2–3 sets × 10–15"
 },
 {
  "id": "db-shoulder-press",
  "name": "Dumbbell shoulder press",
  "category": "upper",
  "level": "intermediate",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Shoulders",
   "Triceps"
  ],
  "sets": "3",
  "reps": "8–12",
  "rest": "90 sec",
  "type": "push",
  "description": "Targets Shoulders, Triceps. Use an appropriate load and pain-free range.",
  "cue": "Press from shoulder height without flaring ribs or arching the back.",
  "prescription": "3 sets × 8–12"
 },
 {
  "id": "db-reverse-fly",
  "name": "Dumbbell reverse fly",
  "category": "upper",
  "level": "intermediate",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Rear delts",
   "Rhomboids",
   "Upper back"
  ],
  "sets": "3",
  "reps": "12–20",
  "rest": "60 sec",
  "type": "row",
  "description": "Targets Rear delts, Rhomboids, Upper back. Use an appropriate load and pain-free range.",
  "cue": "Hinge at hips and lift light weights out to the sides with softly bent elbows.",
  "prescription": "3 sets × 12–20"
 },
 {
  "id": "db-pullover",
  "name": "Dumbbell pullover",
  "category": "upper",
  "level": "intermediate",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Lats",
   "Chest"
  ],
  "sets": "3",
  "reps": "10–15",
  "rest": "75 sec",
  "type": "pull",
  "description": "Targets Lats, Chest. Use an appropriate load and pain-free range.",
  "cue": "Lie on the floor, hold one weight above chest and lower behind head only through a comfortable range.",
  "prescription": "3 sets × 10–15"
 },
 {
  "id": "db-curl",
  "name": "Dumbbell biceps curl",
  "category": "upper",
  "level": "beginner",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Biceps",
   "Forearms"
  ],
  "sets": "2–3",
  "reps": "10–15",
  "rest": "60 sec",
  "type": "row",
  "description": "Targets Biceps, Forearms. Use an appropriate load and pain-free range.",
  "cue": "Keep elbows at sides and curl without swinging.",
  "prescription": "2–3 sets × 10–15"
 },
 {
  "id": "db-reverse-curl",
  "name": "Dumbbell reverse curl",
  "category": "upper",
  "level": "intermediate",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Forearms",
   "Brachioradialis",
   "Biceps"
  ],
  "sets": "3",
  "reps": "10–15",
  "rest": "60 sec",
  "type": "row",
  "description": "Targets Forearms, Brachioradialis, Biceps. Use an appropriate load and pain-free range.",
  "cue": "Use palms-down grip and light weights. Keep wrists straight.",
  "prescription": "3 sets × 10–15"
 },
 {
  "id": "db-wrist-curl",
  "name": "Dumbbell wrist curl",
  "category": "upper",
  "level": "beginner",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Forearms",
   "Grip"
  ],
  "sets": "2–3",
  "reps": "12–20",
  "rest": "45 sec",
  "type": "row",
  "description": "Targets Forearms, Grip. Use an appropriate load and pain-free range.",
  "cue": "Support forearms on thighs, palms up. Move wrists slowly with a light load.",
  "prescription": "2–3 sets × 12–20"
 },
 {
  "id": "db-wrist-extension",
  "name": "Dumbbell wrist extension",
  "category": "upper",
  "level": "beginner",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Forearms"
  ],
  "sets": "2–3",
  "reps": "12–20",
  "rest": "45 sec",
  "type": "row",
  "description": "Targets Forearms. Use an appropriate load and pain-free range.",
  "cue": "Support forearms palms down and lift backs of hands with a very light weight.",
  "prescription": "2–3 sets × 12–20"
 },
 {
  "id": "farmer-carry",
  "name": "Dumbbell farmer carry",
  "category": "upper",
  "level": "intermediate",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Forearms",
   "Grip",
   "Traps",
   "Core"
  ],
  "sets": "3",
  "reps": "30–45 sec",
  "rest": "75 sec",
  "type": "row",
  "description": "Targets Forearms, Grip, Traps, Core. Use an appropriate load and pain-free range.",
  "cue": "Walk on a clear level surface with weights at sides. Keep shoulders level and grip firm.",
  "prescription": "3 sets × 30–45 sec"
 },
 {
  "id": "db-triceps-extension",
  "name": "Dumbbell overhead triceps extension",
  "category": "upper",
  "level": "intermediate",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Triceps"
  ],
  "sets": "3",
  "reps": "10–15",
  "rest": "60 sec",
  "type": "push",
  "description": "Targets Triceps. Use an appropriate load and pain-free range.",
  "cue": "Hold one light dumbbell overhead with both hands. Bend elbows behind head and extend without arching.",
  "prescription": "3 sets × 10–15"
 },
 {
  "id": "db-squeeze-press",
  "name": "Dumbbell squeeze floor press",
  "category": "upper",
  "level": "intermediate",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Chest",
   "Triceps"
  ],
  "sets": "3",
  "reps": "10–15",
  "rest": "75 sec",
  "type": "push",
  "description": "Targets Chest, Triceps. Use an appropriate load and pain-free range.",
  "cue": "Lie on floor and gently press dumbbells together as you extend arms. Lower elbows softly.",
  "prescription": "3 sets × 10–15"
 },
 {
  "id": "db-arnold-press",
  "name": "Arnold press",
  "category": "upper",
  "level": "advanced",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Shoulders",
   "Triceps"
  ],
  "sets": "3",
  "reps": "8–12",
  "rest": "90 sec",
  "type": "push",
  "description": "Targets Shoulders, Triceps. Use an appropriate load and pain-free range.",
  "cue": "Rotate palms outward as you press overhead. Use controlled light loads and a pain-free range.",
  "prescription": "3 sets × 8–12"
 },
 {
  "id": "db-bent-row",
  "name": "Dumbbell bent-over row",
  "category": "upper",
  "level": "intermediate",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Lats",
   "Rhomboids",
   "Biceps"
  ],
  "sets": "3",
  "reps": "8–15",
  "rest": "90 sec",
  "type": "row",
  "description": "Targets Lats, Rhomboids, Biceps. Use an appropriate load and pain-free range.",
  "cue": "Hinge with neutral back, pull elbows toward hips and lower slowly.",
  "prescription": "3 sets × 8–15"
 },
 {
  "id": "renegade-row",
  "name": "Dumbbell renegade row",
  "category": "core",
  "level": "advanced",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Core",
   "Lats",
   "Obliques",
   "Shoulders"
  ],
  "sets": "3",
  "reps": "6–10 / side",
  "rest": "90 sec",
  "type": "plank",
  "description": "Targets Core, Lats, Obliques, Shoulders. Use an appropriate load and pain-free range.",
  "cue": "Use stable non-rolling dumbbells or keep supporting hand on floor. Row without rotating hips.",
  "prescription": "3 sets × 6–10 / side"
 },
 {
  "id": "db-dead-bug",
  "name": "Dumbbell dead bug",
  "category": "core",
  "level": "intermediate",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Abs",
   "Core"
  ],
  "sets": "3",
  "reps": "8–12 / side",
  "rest": "60 sec",
  "type": "plank",
  "description": "Targets Abs, Core. Use an appropriate load and pain-free range.",
  "cue": "Hold one light weight over chest. Lower opposite leg slowly and keep lower back gently supported.",
  "prescription": "3 sets × 8–12 / side"
 },
 {
  "id": "db-weighted-crunch",
  "name": "Dumbbell weighted crunch",
  "category": "core",
  "level": "beginner",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Abs"
  ],
  "sets": "2–3",
  "reps": "10–15",
  "rest": "60 sec",
  "type": "plank",
  "description": "Targets Abs. Use an appropriate load and pain-free range.",
  "cue": "Hold a light dumbbell against chest, curl ribs toward pelvis and lower slowly.",
  "prescription": "2–3 sets × 10–15"
 },
 {
  "id": "db-suitcase-march",
  "name": "Dumbbell suitcase march",
  "category": "core",
  "level": "advanced",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Obliques",
   "Core",
   "Grip"
  ],
  "sets": "3",
  "reps": "30 sec / side",
  "rest": "60 sec",
  "type": "plank",
  "description": "Targets Obliques, Core, Grip. Use an appropriate load and pain-free range.",
  "cue": "Hold a weight on one side and march slowly without leaning. Switch hands.",
  "prescription": "3 sets × 30 sec / side"
 },
 {
  "id": "db-plank-drag",
  "name": "Dumbbell plank drag",
  "category": "core",
  "level": "advanced",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Obliques",
   "Abs",
   "Shoulders"
  ],
  "sets": "3",
  "reps": "6–10 / side",
  "rest": "75 sec",
  "type": "plank",
  "description": "Targets Obliques, Abs, Shoulders. Use an appropriate load and pain-free range.",
  "cue": "In a wide-foot plank drag a light dumbbell across the floor with the opposite hand; resist rotation.",
  "prescription": "3 sets × 6–10 / side"
 },
 {
  "id": "db-overhead-march",
  "name": "Single-arm overhead march",
  "category": "core",
  "level": "advanced",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Core",
   "Obliques",
   "Shoulders"
  ],
  "sets": "3",
  "reps": "20–30 sec / side",
  "rest": "75 sec",
  "type": "plank",
  "description": "Targets Core, Obliques, Shoulders. Use an appropriate load and pain-free range.",
  "cue": "Hold a light weight overhead only if shoulder mobility allows. March slowly without leaning or flaring ribs.",
  "prescription": "3 sets × 20–30 sec / side"
 },
 {
  "id": "db-suitcase-carry",
  "name": "Dumbbell suitcase carry",
  "category": "core",
  "level": "intermediate",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Obliques",
   "Core",
   "Grip"
  ],
  "sets": "3",
  "reps": "30–45 sec / side",
  "rest": "60 sec",
  "type": "row",
  "description": "Targets Obliques, Core, Grip. Use an appropriate load and pain-free range.",
  "cue": "Walk with one weight beside you and keep torso upright. Switch sides.",
  "prescription": "3 sets × 30–45 sec / side"
 },
 {
  "id": "dead-bug",
  "name": "Dead bug",
  "category": "core",
  "level": "beginner",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Abs",
   "Core"
  ],
  "sets": "2–3",
  "reps": "8–12 / side",
  "rest": "45 sec",
  "type": "plank",
  "description": "Targets Abs, Core. Use an appropriate load and pain-free range.",
  "cue": "Lie on back, extend opposite arm and leg without lifting lower back.",
  "prescription": "2–3 sets × 8–12 / side"
 },
 {
  "id": "side-plank",
  "name": "Side plank",
  "category": "core",
  "level": "intermediate",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Obliques",
   "Core"
  ],
  "sets": "3",
  "reps": "20–40 sec / side",
  "rest": "45 sec",
  "type": "plank",
  "description": "Targets Obliques, Core. Use an appropriate load and pain-free range.",
  "cue": "Support on forearm with elbow under shoulder and hips lifted. Breathe normally.",
  "prescription": "3 sets × 20–40 sec / side"
 },
 {
  "id": "hollow-hold",
  "name": "Hollow body hold",
  "category": "core",
  "level": "advanced",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Abs",
   "Core"
  ],
  "sets": "3",
  "reps": "15–30 sec",
  "rest": "60 sec",
  "type": "plank",
  "description": "Targets Abs, Core. Use an appropriate load and pain-free range.",
  "cue": "Flatten lower back against floor and extend limbs only as far as you can maintain control.",
  "prescription": "3 sets × 15–30 sec"
 },
 {
  "id": "bicycle-crunch",
  "name": "Bicycle crunch",
  "category": "core",
  "level": "intermediate",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Abs",
   "Obliques"
  ],
  "sets": "3",
  "reps": "10–15 / side",
  "rest": "45 sec",
  "type": "plank",
  "description": "Targets Abs, Obliques. Use an appropriate load and pain-free range.",
  "cue": "Bring opposite shoulder toward knee without pulling the neck. Alternate slowly.",
  "prescription": "3 sets × 10–15 / side"
 },
 {
  "id": "bird-dog",
  "name": "Bird dog",
  "category": "core",
  "level": "beginner",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Core",
   "Lower back",
   "Glutes"
  ],
  "sets": "2–3",
  "reps": "8–12 / side",
  "rest": "45 sec",
  "type": "plank",
  "description": "Targets Core, Lower back, Glutes. Use an appropriate load and pain-free range.",
  "cue": "From hands and knees extend opposite arm and leg without twisting.",
  "prescription": "2–3 sets × 8–12 / side"
 },
 {
  "id": "plank-shoulder-tap",
  "name": "Plank shoulder tap",
  "category": "core",
  "level": "advanced",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Core",
   "Obliques",
   "Shoulders"
  ],
  "sets": "3",
  "reps": "8–12 / side",
  "rest": "60 sec",
  "type": "plank",
  "description": "Targets Core, Obliques, Shoulders. Use an appropriate load and pain-free range.",
  "cue": "From a wide-foot high plank touch opposite shoulder while keeping hips level.",
  "prescription": "3 sets × 8–12 / side"
 },
 {
  "id": "bodyweight-squat",
  "name": "Bodyweight squat",
  "category": "lower",
  "level": "beginner",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Quads",
   "Glutes"
  ],
  "sets": "2–3",
  "reps": "12–20",
  "rest": "60 sec",
  "type": "squat",
  "description": "Targets Quads, Glutes. Use an appropriate load and pain-free range.",
  "cue": "Sit hips down between knees while keeping feet flat and knees tracking toes.",
  "prescription": "2–3 sets × 12–20"
 },
 {
  "id": "glute-bridge",
  "name": "Glute bridge",
  "category": "lower",
  "level": "beginner",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Glutes",
   "Hamstrings"
  ],
  "sets": "2–3",
  "reps": "12–20",
  "rest": "60 sec",
  "type": "squat",
  "description": "Targets Glutes, Hamstrings. Use an appropriate load and pain-free range.",
  "cue": "Lie on back with bent knees and lift hips by squeezing glutes without arching.",
  "prescription": "2–3 sets × 12–20"
 },
 {
  "id": "single-leg-bridge",
  "name": "Single-leg glute bridge",
  "category": "lower",
  "level": "intermediate",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Glutes",
   "Hamstrings"
  ],
  "sets": "3",
  "reps": "8–15 / side",
  "rest": "60 sec",
  "type": "squat",
  "description": "Targets Glutes, Hamstrings. Use an appropriate load and pain-free range.",
  "cue": "Extend one leg and lift hips using the planted foot. Keep pelvis level.",
  "prescription": "3 sets × 8–15 / side"
 },
 {
  "id": "split-squat",
  "name": "Bodyweight split squat",
  "category": "lower",
  "level": "intermediate",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Quads",
   "Glutes"
  ],
  "sets": "3",
  "reps": "10–15 / side",
  "rest": "75 sec",
  "type": "lunge",
  "description": "Targets Quads, Glutes. Use an appropriate load and pain-free range.",
  "cue": "Stand in a split stance, lower both knees and rise through the front foot.",
  "prescription": "3 sets × 10–15 / side"
 },
 {
  "id": "assisted-single-leg-squat",
  "name": "Assisted single-leg squat",
  "category": "lower",
  "level": "advanced",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Quads",
   "Glutes",
   "Balance"
  ],
  "sets": "3",
  "reps": "6–10 / side",
  "rest": "90 sec",
  "type": "squat",
  "description": "Targets Quads, Glutes, Balance. Use an appropriate load and pain-free range.",
  "cue": "Hold stable support and lower on one leg to a controllable depth. Avoid knee collapse.",
  "prescription": "3 sets × 6–10 / side"
 },
 {
  "id": "db-split-squat",
  "name": "Dumbbell split squat",
  "category": "lower",
  "level": "intermediate",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Quads",
   "Glutes"
  ],
  "sets": "3",
  "reps": "8–12 / side",
  "rest": "90 sec",
  "type": "lunge",
  "description": "Targets Quads, Glutes. Use an appropriate load and pain-free range.",
  "cue": "Hold weights at sides and lower in a stable split stance with front foot flat.",
  "prescription": "3 sets × 8–12 / side"
 },
 {
  "id": "db-bulgarian-squat",
  "name": "Dumbbell rear-foot-elevated split squat",
  "category": "lower",
  "level": "advanced",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Quads",
   "Glutes"
  ],
  "sets": "3",
  "reps": "8–12 / side",
  "rest": "120 sec",
  "type": "lunge",
  "description": "Targets Quads, Glutes. Use an appropriate load and pain-free range.",
  "cue": "Rest rear foot on stable low support. Keep front foot planted and lower with balance.",
  "prescription": "3 sets × 8–12 / side"
 },
 {
  "id": "db-single-leg-rdl",
  "name": "Dumbbell single-leg Romanian deadlift",
  "category": "lower",
  "level": "advanced",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Hamstrings",
   "Glutes",
   "Balance"
  ],
  "sets": "3",
  "reps": "8–12 / side",
  "rest": "90 sec",
  "type": "deadlift",
  "description": "Targets Hamstrings, Glutes, Balance. Use an appropriate load and pain-free range.",
  "cue": "Hinge on one leg with slight knee bend and keep pelvis square. Use support if needed.",
  "prescription": "3 sets × 8–12 / side"
 },
 {
  "id": "db-calf-raise",
  "name": "Dumbbell standing calf raise",
  "category": "lower",
  "level": "beginner",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Calves"
  ],
  "sets": "2–3",
  "reps": "12–20",
  "rest": "60 sec",
  "type": "squat",
  "description": "Targets Calves. Use an appropriate load and pain-free range.",
  "cue": "Hold a light weight and use stable support for balance. Rise and lower heels slowly.",
  "prescription": "2–3 sets × 12–20"
 },
 {
  "id": "db-glute-bridge",
  "name": "Dumbbell glute bridge",
  "category": "lower",
  "level": "beginner",
  "equipment": "dumbbell",
  "location": "home",
  "muscle": [
   "Glutes",
   "Hamstrings"
  ],
  "sets": "2–3",
  "reps": "10–15",
  "rest": "60 sec",
  "type": "squat",
  "description": "Targets Glutes, Hamstrings. Use an appropriate load and pain-free range.",
  "cue": "Pad a light dumbbell across hips and hold it securely. Lift hips without arching.",
  "prescription": "2–3 sets × 10–15"
 },
 {
  "id": "machine-chest-press",
  "name": "Machine chest press",
  "category": "upper",
  "level": "beginner",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Chest",
   "Triceps",
   "Front delts"
  ],
  "sets": "2–3",
  "reps": "8–15",
  "rest": "90 sec",
  "type": "push",
  "description": "Targets Chest, Triceps, Front delts. Use an appropriate load and pain-free range.",
  "cue": "Adjust seat so handles are at chest height. Press without locking elbows hard.",
  "prescription": "2–3 sets × 8–15"
 },
 {
  "id": "machine-pec-deck",
  "name": "Pec deck fly",
  "category": "upper",
  "level": "intermediate",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Chest"
  ],
  "sets": "3",
  "reps": "10–15",
  "rest": "60 sec",
  "type": "push",
  "description": "Targets Chest. Use an appropriate load and pain-free range.",
  "cue": "Adjust seat and bring handles together with soft elbows. Avoid excessive shoulder stretch.",
  "prescription": "3 sets × 10–15"
 },
 {
  "id": "machine-seated-row",
  "name": "Seated cable row",
  "category": "upper",
  "level": "beginner",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Lats",
   "Rhomboids",
   "Biceps"
  ],
  "sets": "2–3",
  "reps": "10–15",
  "rest": "90 sec",
  "type": "row",
  "description": "Targets Lats, Rhomboids, Biceps. Use an appropriate load and pain-free range.",
  "cue": "Keep torso steady and pull handle toward lower ribs. Return with control.",
  "prescription": "2–3 sets × 10–15"
 },
 {
  "id": "cable-face-pull",
  "name": "Cable face pull",
  "category": "upper",
  "level": "intermediate",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Rear delts",
   "Upper back",
   "Traps"
  ],
  "sets": "3",
  "reps": "12–20",
  "rest": "60 sec",
  "type": "pull",
  "description": "Targets Rear delts, Upper back, Traps. Use an appropriate load and pain-free range.",
  "cue": "Use a rope at face height and pull toward forehead with controlled elbows.",
  "prescription": "3 sets × 12–20"
 },
 {
  "id": "cable-triceps-pushdown",
  "name": "Cable triceps pushdown",
  "category": "upper",
  "level": "beginner",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Triceps"
  ],
  "sets": "2–3",
  "reps": "10–15",
  "rest": "60 sec",
  "type": "push",
  "description": "Targets Triceps. Use an appropriate load and pain-free range.",
  "cue": "Keep upper arms still and extend elbows down without leaning.",
  "prescription": "2–3 sets × 10–15"
 },
 {
  "id": "cable-curl",
  "name": "Cable biceps curl",
  "category": "upper",
  "level": "beginner",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Biceps",
   "Forearms"
  ],
  "sets": "2–3",
  "reps": "10–15",
  "rest": "60 sec",
  "type": "row",
  "description": "Targets Biceps, Forearms. Use an appropriate load and pain-free range.",
  "cue": "Keep elbows by sides and curl without using body momentum.",
  "prescription": "2–3 sets × 10–15"
 },
 {
  "id": "cable-lateral-raise",
  "name": "Single-arm cable lateral raise",
  "category": "upper",
  "level": "intermediate",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Side delts",
   "Shoulders"
  ],
  "sets": "3",
  "reps": "12–20 / side",
  "rest": "60 sec",
  "type": "row",
  "description": "Targets Side delts, Shoulders. Use an appropriate load and pain-free range.",
  "cue": "Use a low pulley and raise arm to shoulder height with soft elbow.",
  "prescription": "3 sets × 12–20 / side"
 },
 {
  "id": "cable-crossover",
  "name": "Cable chest fly",
  "category": "upper",
  "level": "advanced",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Chest"
  ],
  "sets": "3",
  "reps": "10–15",
  "rest": "75 sec",
  "type": "push",
  "description": "Targets Chest. Use an appropriate load and pain-free range.",
  "cue": "Use a stable split stance and bring handles together in an arc without excessive shoulder extension.",
  "prescription": "3 sets × 10–15"
 },
 {
  "id": "machine-shoulder-press",
  "name": "Machine shoulder press",
  "category": "upper",
  "level": "beginner",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Shoulders",
   "Triceps"
  ],
  "sets": "2–3",
  "reps": "8–12",
  "rest": "90 sec",
  "type": "push",
  "description": "Targets Shoulders, Triceps. Use an appropriate load and pain-free range.",
  "cue": "Set seat height so handles start comfortably near shoulders. Press smoothly.",
  "prescription": "2–3 sets × 8–12"
 },
 {
  "id": "machine-reverse-fly",
  "name": "Reverse pec deck",
  "category": "upper",
  "level": "intermediate",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Rear delts",
   "Rhomboids"
  ],
  "sets": "3",
  "reps": "12–20",
  "rest": "60 sec",
  "type": "row",
  "description": "Targets Rear delts, Rhomboids. Use an appropriate load and pain-free range.",
  "cue": "Face the pad and open arms sideways without shrugging.",
  "prescription": "3 sets × 12–20"
 },
 {
  "id": "machine-assisted-pullup",
  "name": "Assisted pull-up",
  "category": "upper",
  "level": "intermediate",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Lats",
   "Biceps",
   "Upper back"
  ],
  "sets": "3",
  "reps": "6–12",
  "rest": "90 sec",
  "type": "pull",
  "description": "Targets Lats, Biceps, Upper back. Use an appropriate load and pain-free range.",
  "cue": "Select sufficient assistance and pull elbows down. Lower slowly.",
  "prescription": "3 sets × 6–12"
 },
 {
  "id": "barbell-row",
  "name": "Barbell bent-over row",
  "category": "upper",
  "level": "advanced",
  "equipment": "barbell",
  "location": "gym",
  "muscle": [
   "Lats",
   "Rhomboids",
   "Biceps"
  ],
  "sets": "3",
  "reps": "6–12",
  "rest": "120 sec",
  "type": "row",
  "description": "Targets Lats, Rhomboids, Biceps. Use an appropriate load and pain-free range.",
  "cue": "Hinge at hips with neutral spine. Pull bar toward lower ribs without jerking.",
  "prescription": "3 sets × 6–12"
 },
 {
  "id": "barbell-incline-press",
  "name": "Incline barbell bench press",
  "category": "upper",
  "level": "intermediate",
  "equipment": "barbell",
  "location": "gym",
  "muscle": [
   "Upper chest",
   "Front delts",
   "Triceps"
  ],
  "sets": "3",
  "reps": "8–12",
  "rest": "120 sec",
  "type": "push",
  "description": "Targets Upper chest, Front delts, Triceps. Use an appropriate load and pain-free range.",
  "cue": "Use a low incline and safeties or spotter. Lower bar under control toward upper chest.",
  "prescription": "3 sets × 8–12"
 },
 {
  "id": "barbell-overhead-press",
  "name": "Standing barbell overhead press",
  "category": "upper",
  "level": "advanced",
  "equipment": "barbell",
  "location": "gym",
  "muscle": [
   "Shoulders",
   "Triceps"
  ],
  "sets": "3",
  "reps": "6–10",
  "rest": "120 sec",
  "type": "push",
  "description": "Targets Shoulders, Triceps. Use an appropriate load and pain-free range.",
  "cue": "Brace trunk and press bar overhead without leaning back. Start with a light bar.",
  "prescription": "3 sets × 6–10"
 },
 {
  "id": "barbell-curl",
  "name": "Barbell biceps curl",
  "category": "upper",
  "level": "intermediate",
  "equipment": "barbell",
  "location": "gym",
  "muscle": [
   "Biceps",
   "Forearms"
  ],
  "sets": "3",
  "reps": "8–12",
  "rest": "75 sec",
  "type": "row",
  "description": "Targets Biceps, Forearms. Use an appropriate load and pain-free range.",
  "cue": "Keep elbows still and wrists neutral while curling.",
  "prescription": "3 sets × 8–12"
 },
 {
  "id": "barbell-shrug",
  "name": "Barbell shrug",
  "category": "upper",
  "level": "intermediate",
  "equipment": "barbell",
  "location": "gym",
  "muscle": [
   "Upper traps",
   "Grip"
  ],
  "sets": "3",
  "reps": "10–15",
  "rest": "90 sec",
  "type": "row",
  "description": "Targets Upper traps, Grip. Use an appropriate load and pain-free range.",
  "cue": "Lift shoulders straight up and lower without rolling.",
  "prescription": "3 sets × 10–15"
 },
 {
  "id": "leg-press",
  "name": "Leg press",
  "category": "lower",
  "level": "beginner",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Quads",
   "Glutes"
  ],
  "sets": "2–3",
  "reps": "10–15",
  "rest": "90 sec",
  "type": "squat",
  "description": "Targets Quads, Glutes. Use an appropriate load and pain-free range.",
  "cue": "Set safety stops, keep pelvis on pad and lower only as far as back remains supported.",
  "prescription": "2–3 sets × 10–15"
 },
 {
  "id": "leg-extension",
  "name": "Leg extension",
  "category": "lower",
  "level": "beginner",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Quads"
  ],
  "sets": "2–3",
  "reps": "12–15",
  "rest": "60 sec",
  "type": "squat",
  "description": "Targets Quads. Use an appropriate load and pain-free range.",
  "cue": "Align knee with machine pivot and extend slowly without kicking.",
  "prescription": "2–3 sets × 12–15"
 },
 {
  "id": "seated-leg-curl",
  "name": "Seated leg curl",
  "category": "lower",
  "level": "beginner",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Hamstrings"
  ],
  "sets": "2–3",
  "reps": "10–15",
  "rest": "60 sec",
  "type": "deadlift",
  "description": "Targets Hamstrings. Use an appropriate load and pain-free range.",
  "cue": "Align knee with pivot and curl heels down against resistance.",
  "prescription": "2–3 sets × 10–15"
 },
 {
  "id": "lying-leg-curl",
  "name": "Lying leg curl",
  "category": "lower",
  "level": "intermediate",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Hamstrings"
  ],
  "sets": "3",
  "reps": "10–15",
  "rest": "60 sec",
  "type": "deadlift",
  "description": "Targets Hamstrings. Use an appropriate load and pain-free range.",
  "cue": "Keep hips on pad and curl heels toward glutes without arching.",
  "prescription": "3 sets × 10–15"
 },
 {
  "id": "machine-calf-raise",
  "name": "Machine calf raise",
  "category": "lower",
  "level": "intermediate",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Calves"
  ],
  "sets": "3",
  "reps": "12–20",
  "rest": "60 sec",
  "type": "squat",
  "description": "Targets Calves. Use an appropriate load and pain-free range.",
  "cue": "Use stable foot placement and move ankles through a controlled range.",
  "prescription": "3 sets × 12–20"
 },
 {
  "id": "hack-squat",
  "name": "Hack squat",
  "category": "lower",
  "level": "advanced",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Quads",
   "Glutes"
  ],
  "sets": "3",
  "reps": "8–12",
  "rest": "120 sec",
  "type": "squat",
  "description": "Targets Quads, Glutes. Use an appropriate load and pain-free range.",
  "cue": "Set safety stops, keep back on pad and descend with knees tracking toes.",
  "prescription": "3 sets × 8–12"
 },
 {
  "id": "barbell-squat",
  "name": "Barbell back squat",
  "category": "lower",
  "level": "advanced",
  "equipment": "barbell",
  "location": "gym",
  "muscle": [
   "Quads",
   "Glutes",
   "Core"
  ],
  "sets": "3",
  "reps": "6–10",
  "rest": "150 sec",
  "type": "squat",
  "description": "Targets Quads, Glutes, Core. Use an appropriate load and pain-free range.",
  "cue": "Use rack safeties and learn with light weight. Brace and keep feet planted throughout.",
  "prescription": "3 sets × 6–10"
 },
 {
  "id": "barbell-rdl",
  "name": "Barbell Romanian deadlift",
  "category": "lower",
  "level": "intermediate",
  "equipment": "barbell",
  "location": "gym",
  "muscle": [
   "Hamstrings",
   "Glutes",
   "Back"
  ],
  "sets": "3",
  "reps": "8–12",
  "rest": "120 sec",
  "type": "deadlift",
  "description": "Targets Hamstrings, Glutes, Back. Use an appropriate load and pain-free range.",
  "cue": "Push hips back with soft knees and bar close to legs. Stop before back rounds.",
  "prescription": "3 sets × 8–12"
 },
 {
  "id": "barbell-hip-thrust",
  "name": "Barbell hip thrust",
  "category": "lower",
  "level": "intermediate",
  "equipment": "barbell",
  "location": "gym",
  "muscle": [
   "Glutes",
   "Hamstrings"
  ],
  "sets": "3",
  "reps": "8–15",
  "rest": "90 sec",
  "type": "squat",
  "description": "Targets Glutes, Hamstrings. Use an appropriate load and pain-free range.",
  "cue": "Use a secured bench and pad the bar. Lift hips with ribs down, not by arching back.",
  "prescription": "3 sets × 8–15"
 },
 {
  "id": "cable-crunch",
  "name": "Kneeling cable crunch",
  "category": "core",
  "level": "intermediate",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Abs"
  ],
  "sets": "3",
  "reps": "10–15",
  "rest": "60 sec",
  "type": "plank",
  "description": "Targets Abs. Use an appropriate load and pain-free range.",
  "cue": "Kneel under high pulley and curl ribs toward pelvis. Avoid pulling with arms.",
  "prescription": "3 sets × 10–15"
 },
 {
  "id": "cable-pallof",
  "name": "Cable Pallof press",
  "category": "core",
  "level": "beginner",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Core",
   "Obliques"
  ],
  "sets": "2–3",
  "reps": "10–12 / side",
  "rest": "60 sec",
  "type": "plank",
  "description": "Targets Core, Obliques. Use an appropriate load and pain-free range.",
  "cue": "Stand side-on to pulley and press handle forward without torso rotation.",
  "prescription": "2–3 sets × 10–12 / side"
 },
 {
  "id": "cable-woodchop",
  "name": "Cable woodchop",
  "category": "core",
  "level": "advanced",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Obliques",
   "Core"
  ],
  "sets": "3",
  "reps": "8–12 / side",
  "rest": "75 sec",
  "type": "plank",
  "description": "Targets Obliques, Core. Use an appropriate load and pain-free range.",
  "cue": "Use light resistance and controlled rotation through hips and torso. Avoid jerking.",
  "prescription": "3 sets × 8–12 / side"
 },
 {
  "id": "machine-ab-crunch",
  "name": "Abdominal crunch machine",
  "category": "core",
  "level": "beginner",
  "equipment": "machine",
  "location": "gym",
  "muscle": [
   "Abs"
  ],
  "sets": "2–3",
  "reps": "10–15",
  "rest": "60 sec",
  "type": "plank",
  "description": "Targets Abs. Use an appropriate load and pain-free range.",
  "cue": "Adjust seat and curl torso slowly without forcing neck.",
  "prescription": "2–3 sets × 10–15"
 },
 {
  "id": "barbell-landmine-rotation",
  "name": "Landmine rotation",
  "category": "core",
  "level": "advanced",
  "equipment": "barbell",
  "location": "gym",
  "muscle": [
   "Obliques",
   "Core",
   "Shoulders"
  ],
  "sets": "3",
  "reps": "8–12 / side",
  "rest": "90 sec",
  "type": "plank",
  "description": "Targets Obliques, Core, Shoulders. Use an appropriate load and pain-free range.",
  "cue": "Use a securely anchored landmine and light load. Pivot feet and hips together without twisting knees.",
  "prescription": "3 sets × 8–12 / side"
 },
 {
  "id": "barbell-rollout",
  "name": "Barbell rollout",
  "category": "core",
  "level": "advanced",
  "equipment": "barbell",
  "location": "gym",
  "muscle": [
   "Abs",
   "Core",
   "Shoulders"
  ],
  "sets": "3",
  "reps": "5–10",
  "rest": "90 sec",
  "type": "plank",
  "description": "Targets Abs, Core, Shoulders. Use an appropriate load and pain-free range.",
  "cue": "Kneel on a mat with a bar that rolls freely. Extend only as far as you can resist lower-back arching.",
  "prescription": "3 sets × 5–10"
 },
 {
  "id": "cat-cow",
  "name": "Cat-cow",
  "category": "mobility",
  "level": "beginner",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Spine",
   "Back"
  ],
  "sets": "2",
  "reps": "8–12",
  "rest": "30 sec",
  "type": "plank",
  "description": "Targets Spine, Back. Use an appropriate load and pain-free range.",
  "cue": "On hands and knees alternate gentle spinal rounding and extension without pain.",
  "prescription": "2 sets × 8–12"
 },
 {
  "id": "thoracic-rotation",
  "name": "Side-lying thoracic rotation",
  "category": "mobility",
  "level": "beginner",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Upper back",
   "Shoulders"
  ],
  "sets": "2",
  "reps": "8–10 / side",
  "rest": "30 sec",
  "type": "row",
  "description": "Targets Upper back, Shoulders. Use an appropriate load and pain-free range.",
  "cue": "Lie on side with bent knees and open upper arm toward opposite side within comfort.",
  "prescription": "2 sets × 8–10 / side"
 },
 {
  "id": "ankle-mobility",
  "name": "Ankle knee-to-wall mobility",
  "category": "mobility",
  "level": "beginner",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Ankles",
   "Calves"
  ],
  "sets": "2",
  "reps": "8–12 / side",
  "rest": "30 sec",
  "type": "lunge",
  "description": "Targets Ankles, Calves. Use an appropriate load and pain-free range.",
  "cue": "Keep heel down and move knee toward wall in line with toes.",
  "prescription": "2 sets × 8–12 / side"
 },
 {
  "id": "wall-slide",
  "name": "Wall slide",
  "category": "mobility",
  "level": "intermediate",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Shoulders",
   "Upper back"
  ],
  "sets": "2",
  "reps": "10–12",
  "rest": "30 sec",
  "type": "push",
  "description": "Targets Shoulders, Upper back. Use an appropriate load and pain-free range.",
  "cue": "Stand at wall and slide arms overhead without excessive lower-back arch.",
  "prescription": "2 sets × 10–12"
 },
 {
  "id": "hip-90-90",
  "name": "90/90 hip switch",
  "category": "mobility",
  "level": "intermediate",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Hips",
   "Glutes"
  ],
  "sets": "2",
  "reps": "8–10 / side",
  "rest": "30 sec",
  "type": "lunge",
  "description": "Targets Hips, Glutes. Use an appropriate load and pain-free range.",
  "cue": "Sit with knees bent and rotate legs side to side within pain-free range.",
  "prescription": "2 sets × 8–10 / side"
 },
 {
  "id": "deep-squat-mobility",
  "name": "Supported deep squat hold",
  "category": "mobility",
  "level": "advanced",
  "equipment": "bodyweight",
  "location": "home",
  "muscle": [
   "Hips",
   "Ankles",
   "Quads"
  ],
  "sets": "2",
  "reps": "20–30 sec",
  "rest": "45 sec",
  "type": "squat",
  "description": "Targets Hips, Ankles, Quads. Use an appropriate load and pain-free range.",
  "cue": "Hold stable support and descend to a comfortable depth with heels grounded. Do not force range.",
  "prescription": "2 sets × 20–30 sec"
 }
]);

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
 state.search='';state.muscle='all';if($('#muscleFilter'))$('#muscleFilter').value='all';state.category='all';state.level='all';state.equipment='all';state.location='all';
 $('#exerciseSearch').value='';for(const id of ['#levelFilter','#equipmentFilter','#locationFilter'])$(id).value='all';
 $$('.category-tab').forEach(t=>t.classList.toggle('active',t.dataset.category==='all'));renderExercises();
}
function initMuscleFilter(){
 const row=$('.filter-row');if(!row||$('#muscleFilter'))return;
 const wrap=document.createElement('div');wrap.className='select-wrap';wrap.innerHTML='<label for="muscleFilter">Muscle</label><select id="muscleFilter"><option value="all">All muscles</option>'+[['chest','Chest'],['shoulder','Shoulders'],['delts','Delts'],['lats','Lats'],['back','Back'],['rhomboids','Shoulder blades'],['traps','Traps'],['neck','Neck'],['biceps','Biceps'],['triceps','Triceps'],['forearms','Forearms'],['grip','Grip'],['abs','Abs'],['core','Core'],['obliques','Obliques'],['quads','Quads'],['hamstrings','Hamstrings'],['glutes','Glutes'],['calves','Calves']].map(([v,l])=>'<option value="'+v+'">'+l+'</option>').join('')+'</select>';
 row.append(wrap);$('#muscleFilter').addEventListener('change',e=>{state.muscle=e.target.value;renderExercises()});
}
function renderExercises() {
  const grid = $('#exerciseGrid');
  if (!grid) return;
  $$('.category-tab').forEach(tab => {
    const count = exercises.filter(ex => (tab.dataset.category==='all'||ex.category===tab.dataset.category) && (state.level==='all'||ex.level===state.level) && (state.equipment==='all'||ex.equipment===state.equipment) && (state.location==='all'||ex.location===state.location||(state.location==='gym'&&ex.location==='home')) && (!state.muscle||state.muscle==='all'||ex.muscle.some(m=>m.toLowerCase().includes(state.muscle))) && state.search.trim().toLowerCase().split(/\s+/).every(term=>(ex.name+' '+ex.muscle.join(' ')+' '+ex.category+' '+ex.equipment).toLowerCase().includes(term))).length;
    const label = $('span', tab);
    if (label) label.textContent = count;
  });
  const navCount = $('.nav-count');
  if (navCount) navCount.textContent = exercises.length;
  const filtered = exercises.filter(ex => {
    const matchesSearch = state.search.trim().toLowerCase().split(/\s+/).every(term => (ex.name+' '+ex.muscle.join(' ')+' '+ex.category+' '+ex.equipment).toLowerCase().includes(term));
    const matchesCategory = state.category === 'all' || ex.category === state.category;
    const matchesLevel = state.level === 'all' || ex.level === state.level;
    const matchesEquipment = state.equipment === 'all' || ex.equipment === state.equipment;
    const matchesLocation = state.location === 'all' || ex.location === state.location || (state.location === 'gym' && ex.location === 'home');
    const matchesMuscle=!state.muscle||state.muscle==='all'||ex.muscle.some(m=>m.toLowerCase().includes(state.muscle));
    return matchesSearch && matchesCategory && matchesLevel && matchesEquipment && matchesLocation && matchesMuscle;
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
 bodyweight:{upper:['push-up','pike-push-up','prone-w-raise','reverse-snow-angel'],lower:['split-squat','glute-bridge','calf-raise','reverse-crunch'],full:['bodyweight-squat','push-up','glute-bridge','bird-dog','front-plank'],recovery:['shoulder-circles','hip-flexor-stretch']},
 dumbbell:{upper:['floor-press','one-arm-row','lateral-raise','hammer-curl','dumbbell-shrug'],lower:['goblet-squat','romanian-deadlift','calf-raise','reverse-crunch'],full:['goblet-squat','floor-press','one-arm-row','front-plank'],recovery:['shoulder-circles','hip-flexor-stretch']},
 gym:{upper:['machine-chest-press','lat-pulldown','machine-seated-row','lateral-raise','hammer-curl','cable-triceps-pushdown'],lower:['leg-press','seated-leg-curl','machine-calf-raise','cable-crunch'],full:['leg-press','machine-chest-press','machine-seated-row','seated-leg-curl','front-plank'],recovery:['shoulder-circles','hip-flexor-stretch']}
 };
 function render(){
 const type=mode.value,lv=level.value,c=catalog[type];if(!c)return;
 const upper=lv==='advanced'?(type==='dumbbell'?['floor-press','db-bent-row','db-arnold-press','db-reverse-fly','farmer-carry']:type==='gym'?['barbell-incline-press','barbell-row','lat-pulldown','cable-lateral-raise','cable-face-pull']:['archer-push-up','pike-push-up','prone-w-raise','reverse-snow-angel']):c.upper;
 const lower=lv==='advanced'?(type==='dumbbell'?['db-bulgarian-squat','db-single-leg-rdl','db-calf-raise','db-plank-drag']:type==='gym'?['barbell-squat','barbell-rdl','machine-calf-raise','cable-woodchop']:['assisted-single-leg-squat','single-leg-bridge','calf-raise','hollow-hold']):c.lower;
 const days=lv==='beginner'?[['Monday','Full body',c.full],['Tuesday','Mobility',c.recovery],['Thursday','Full body',c.full],['Friday','Mobility',c.recovery],['Saturday','Full body',c.full]]:[['Monday','Upper body',upper],['Tuesday','Lower body',lower],['Thursday','Upper body',upper],['Friday','Lower body',lower],['Saturday','Full body',c.full]];
 const bodyweightNote=type==='bodyweight'?' No-equipment training has limited pulling resistance for back and forearm growth.':'';
 const sets=lv==='beginner'?2:3;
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
try{initMuscleFilter();resetExerciseFilters();}catch(e){console.error('Exercise library initialization failed',e);}
try{renderProgress();}catch(e){console.error('Progress initialization failed',e);}
try{initRoutineBuilder();}catch(e){console.error('Workout plan initialization failed',e);}
try{installIntegration();}catch(e){console.error('Account initialization failed',e);const n=document.getElementById('authMessage');if(n)n.textContent='Account initialization failed. Please reload the app or contact support.';}
