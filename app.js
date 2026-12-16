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
  $$('.nav-item, .mobile-nav-item').forEach(item => item.classList.toggle('active', item.dataset.view === (view==='session'?'plans':view)));
  const crumb = view==='session'?'Workout session':view.charAt(0).toUpperCase() + view.slice(1);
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

function updatePlanCopy(){window.kinetiqRefreshWeeklyPlan?.();}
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


function buildWeeklyPlan(exercises,{level="intermediate",mode="dumbbell",goal="build",minutes=20,days=["Monday","Tuesday","Thursday","Friday","Saturday"],focus="balanced"}={}){
 const lookup=Object.fromEntries(exercises.map(e=>[e.id,e]));
 const c={
 bodyweight:{push:["incline-push-up","push-up","pike-push-up","close-grip-push-up","scapular-push-up"],pull:["prone-w-raise","prone-y-raise","reverse-snow-angel","scapular-push-up","bird-dog"],legs:["bodyweight-squat","split-squat","glute-bridge","calf-raise","reverse-crunch"],core:["dead-bug","front-plank","reverse-crunch","side-plank","bird-dog"],extra:["prone-y-raise","scapular-push-up","neck-isometric","dead-bug","hip-flexor-stretch"]},
 dumbbell:{push:["floor-press","db-shoulder-press","lateral-raise","db-triceps-extension","db-squeeze-press"],pull:["one-arm-row","db-bent-row","db-reverse-fly","hammer-curl","dumbbell-shrug","db-wrist-curl","db-wrist-extension"],legs:["goblet-squat","romanian-deadlift","db-split-squat","db-calf-raise","reverse-crunch"],core:["db-weighted-crunch","db-dead-bug","front-plank","db-suitcase-carry","reverse-crunch"],extra:["lateral-raise","hammer-curl","dumbbell-shrug","farmer-carry","db-wrist-extension","neck-isometric","reverse-crunch"]},
 gym:{push:["machine-chest-press","machine-shoulder-press","cable-lateral-raise","cable-triceps-pushdown","machine-pec-deck"],pull:["lat-pulldown","machine-seated-row","cable-face-pull","cable-curl","dumbbell-shrug","db-wrist-curl"],legs:["leg-press","seated-leg-curl","db-split-squat","machine-calf-raise","cable-crunch"],core:["cable-pallof","cable-crunch","front-plank","dead-bug","side-plank"],extra:["lateral-raise","cable-face-pull","hammer-curl","dumbbell-shrug","farmer-carry","neck-isometric","reverse-crunch"]}
 }[mode];
 if(!c)return [];
 const unique=ids=>[...new Set(ids)];
 const permitted=id=>lookup[id]&&(level!=="beginner"||lookup[id].level==="beginner");
 const pick=(list,n=1)=>list.filter(permitted).slice(0,n);
 const full=unique([...pick(c.legs,1),...pick(c.push,1),...pick(c.pull,1),...pick(c.legs.slice(1),1),...pick(c.core,1),...pick(c.extra,1)]);
 const upper=unique([...pick(c.push,1),...pick(c.pull,1),...pick(c.push.slice(1),1),...pick(c.pull.slice(1),1),...pick(c.extra,2)]);
 const lower=unique([...pick(c.legs,2),...pick(c.legs.slice(3),1),...pick(c.core,1),...pick(c.legs.slice(2),1),...pick(c.core,2)]);
 const push=unique([...pick(c.push,5),...pick(c.core,1)]);
 const pull=unique([...pick(c.pull,6),...pick(c.core,1)]);
 const priority=focus==="vtaper"?unique([...pick(c.extra,1),...pick(c.pull,1),...pick(c.extra.filter(id=>/wrist|carry|shrug/.test(id)),2),...pick(c.core,1)]):focus==="core"?unique([...pick(c.core,3),...pick(c.extra,2)]):unique([...pick(c.core,1),...pick(c.extra.filter(id=>/shrug|carry|wrist/.test(id)),2),...pick(c.extra.filter(id=>id==="neck-isometric"),1),...pick(c.extra,3)]);
 const recovery=["shoulder-circles","cat-cow","hip-flexor-stretch","dead-bug"].filter(permitted);
 const count=days.length;
 let split=count<=3?Array.from({length:count},(_,i)=>[i%2===0?"Full body A":"Full body B",i%2===0?full:unique([...pick(c.legs.slice(1),1),...pick(c.push.slice(1),1),...pick(c.pull.slice(1),1),...full])]):count===4?[["Upper A",upper],["Lower A",lower],["Upper B",unique([...pick(c.pull,1),...upper])],["Lower B",unique([...pick(c.legs.slice(1),1),...lower])]]:[["Push",push],["Pull",pull],["Lower body",lower],["Upper body & core",unique([...pick(c.push,1),...pick(c.pull,1),...pick(c.core,1),...upper])],["Accessories & mobility",priority]];
 if(level==="beginner"&&count>=4)split=count===4?[["Full body A",full],["Mobility",recovery],["Full body B",full],["Mobility & core",recovery]]:[["Full body A",full],["Mobility",recovery],["Full body B",full],["Mobility & core",recovery],["Full body C",full]];
 return days.map((day,i)=>{
 const [title,ids]=split[i];const mobility=title.includes("Mobility")&&!title.includes("Accessories");const warm=minutes<=20?180:300,cool=120;
 let left=minutes*60-warm-cool;const rows=[];
 const baseSets=mobility||level==="beginner"||minutes<=20||goal==="fitness"?2:3;
 const maxEx=minutes<=20?4:minutes<=30?5:7;
 for(const id of ids.filter(permitted).slice(0,maxEx)){
  const ex=lookup[id],rest=parseInt(ex.rest)||60;
  const isTimed=/sec|\ds\b/.test(ex.reps);const nums=ex.reps.match(/\d+/g)||["12"];const reps=Number(nums[nums.length-1]);
  const work=(isTimed?reps:Math.max(25,reps*3))*(/side|direction/.test(ex.reps)||ex.id==="one-arm-row"?(ex.id==="neck-isometric"?4:2):1);
  let sets=baseSets;while(sets>0&&sets*(work+rest)+20>left)sets--;
  if(!sets)continue;left-=sets*(work+rest)+20;rows.push({id,sets,reps:ex.reps,rest,work});
 }
 return {day,title:goal==="fitness"&&!mobility?title+" · controlled pace":title,rows,minutes,estimated:Math.ceil((minutes*60-left)/60),warm,cool};
 });
}
function workoutClock(plan,now=Date.now){
 let status="ready",active=null,restUntil=0,first=null,ended=null;
 const rows=plan.rows.map(x=>({...x,done:0,elapsed:0,records:[]}));
 const clock=()=>now();
 return {
 rows,
 snapshot(){return {status,active:active?{index:active.index,seconds:Math.max(0,Math.floor((clock()-active.at)/1000))}:null,rest:Math.max(0,Math.ceil((restUntil-clock())/1000)),elapsed:first===null?0:Math.max(0,Math.floor(((ended??clock())-first)/1000)),completed:rows.reduce((n,x)=>n+x.done,0),total:rows.reduce((n,x)=>n+x.sets,0)}},
 start(index){const row=rows[index];if(status==="finished"||active||clock()<restUntil||!row||row.done>=row.sets)return false;if(first===null)first=clock();status="running";active={index,at:clock()};return true},
 finish(index){if(status==="finished"||!active||active.index!==index)return false;const seconds=Math.max(0,Math.floor((clock()-active.at)/1000));if(seconds<1)return false;const row=rows[index];row.done++;row.elapsed+=seconds;row.records.push(seconds);active=null;restUntil=rows.every(x=>x.done===x.sets)?0:clock()+row.rest*1000;return true},
 skipRest(){restUntil=0},
 end(){if(status==="finished"||active||!rows.some(x=>x.done))return false;ended=clock();status="finished";restUntil=0;return true}
 };
}
function initRoutineBuilder(){
 const builder=$(".routine-builder"),host=$("#plansView");if(!builder||!host)return;
 const goalTabs=host.querySelector(".goal-switcher");if(goalTabs)host.insertBefore(goalTabs,builder);
 host.querySelector(".plan-layout")?.remove();
 const style=document.createElement("style");style.textContent=`#plansView .routine-builder{background:#141719;border:1px solid #292e30;padding:22px}#plansView .routine-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px}#plansView .routine-controls select{background:#101314;color:#eff1ec;border:1px solid #3b4140;padding:10px;border-radius:8px}#kpDays{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 18px}#kpDays label{display:flex;align-items:center;gap:6px;padding:8px 10px;border:1px solid #39423b;border-radius:8px;font-size:12px;cursor:pointer}#kpDays input{accent-color:#c4ff36}#routineDays{display:grid;gap:10px}.kp-day{display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;padding:16px;border:1px solid #303635;border-radius:12px;background:#101314}.kp-day h3{font-size:17px;margin:5px 0}.kp-day p,.kp-note{font-size:12px;color:#a7ada7;line-height:1.5}.kp-tag{font-size:10px;font-weight:700;letter-spacing:.08em;color:#c7fa61}.kp-rest{opacity:.8}.kp-day .primary-btn{min-height:42px}.kp-week-summary{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:#c7cdc6}.kp-week-summary span{border:1px solid #303635;padding:8px 12px;border-radius:8px}#sessionView{padding-bottom:90px}#sessionView .kp-top{display:flex;justify-content:space-between;align-items:start;gap:14px;flex-wrap:wrap;margin-bottom:18px}#sessionView .kp-top h1{font-size:clamp(28px,4vw,44px);margin:8px 0}#sessionView .kp-panel{background:#141719;border:1px solid #303635;padding:18px;border-radius:14px;margin-bottom:12px}#sessionView .kp-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}#sessionView .kp-stats div{background:#101314;padding:14px;border-radius:9px;min-width:0}#sessionView .kp-stats strong{display:block;font-size:clamp(20px,3vw,30px);font-variant-numeric:tabular-nums;margin-top:6px}#sessionView .kp-stats small,#sessionView p{color:#a7ada7;font-size:12px;line-height:1.55}#sessionView .kp-progress{height:5px;background:#333b34;border-radius:9px;overflow:hidden;margin-top:12px}#sessionView .kp-progress i{display:block;background:#c4ff36;height:100%;width:0}#sessionView .kp-ex{display:grid;grid-template-columns:1fr auto;gap:12px;align-items:start}#sessionView .kp-ex h3{font-size:18px;margin:6px 0}#sessionView .kp-ex button.kp-name{display:block;text-align:left;color:#f0f2ec;background:none;border:0;padding:0;cursor:pointer;font-size:18px;font-weight:750}#sessionView .kp-ex button.kp-name:hover{text-decoration:underline}#sessionView .kp-setdots{display:flex;gap:6px;margin:9px 0;flex-wrap:wrap}#sessionView .kp-setdots span{border:1px solid #434b41;background:#191f1b;padding:5px 8px;border-radius:6px;font-size:11px}#sessionView .kp-setdots .done{color:#c4ff36;border-color:#739a36}#sessionView .kp-ex .kp-action{display:grid;gap:7px;min-width:132px}#sessionView button{cursor:pointer}#sessionView button:disabled{cursor:not-allowed;opacity:.45}#sessionView .kp-footer{display:flex;gap:10px;flex-wrap:wrap;align-items:center}#sessionView .kp-secondary{background:#1b211d;color:#e1e8db;border:1px solid #404a40;border-radius:8px;padding:10px 14px;font-weight:650}#sessionView .kp-restline{margin-top:12px;display:flex;gap:12px;align-items:center;flex-wrap:wrap}#sessionView .kp-details{grid-column:1/-1;border-top:1px solid #303635;padding-top:10px}#sessionView .kp-details summary{cursor:pointer;color:#c4ff36;font-size:12px}#sessionView .kp-details p{margin:7px 0}#sessionView .kp-status{color:#c4ff36;font-size:13px}body:has(#sessionView.active-view) #exerciseModal .modal-start{display:none!important}@media(max-width:600px){#plansView .routine-builder{padding:14px}.kp-day{grid-template-columns:1fr}.kp-day .primary-btn{width:100%}#sessionView .kp-panel{padding:13px}#sessionView .kp-ex{grid-template-columns:1fr}#sessionView .kp-ex .kp-action{grid-template-columns:1fr 1fr;min-width:0}#sessionView .kp-stats div{padding:9px}#sessionView .kp-stats small{font-size:10px}}`;
 document.head.append(style);
 const weekdays=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
 let prefs={level:"intermediate",mode:"dumbbell",minutes:20,focus:"balanced",days:weekdays.filter(d=>d!=="Wednesday"&&d!=="Sunday")};
 try{const old=JSON.parse(localStorage.getItem("kinetiq.weekly.settings.v1")||"null");if(old&&["beginner","intermediate","advanced"].includes(old.level)&&["bodyweight","dumbbell","gym"].includes(old.mode)&&[20,30,45,60].includes(old.minutes)&&["balanced","vtaper","core"].includes(old.focus)&&Array.isArray(old.days)){prefs={...old,days:weekdays.filter(d=>old.days.includes(d)).slice(0,5)};if(prefs.days.length<2)prefs.days=["Monday","Thursday"]}}catch{}
 builder.innerHTML='<span class="kp-tag">PERSONAL WEEKLY PROGRAMME</span><h2 id="routineTitle" style="margin-top:9px">Your training week</h2><p>Choose the goal above, then tailor the schedule to your level, equipment, time and focus. Each session has its own guided workout screen.</p><div class="routine-controls"><label>Level<select id="routineLevel"><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></label><label>Equipment<select id="routineMode"><option value="bodyweight">Home · No equipment</option><option value="dumbbell">Home · Dumbbells</option><option value="gym">Gym · Weights & machines</option></select></label><label>Time per session<select id="kpMinutes"><option value="20">20 minutes</option><option value="30">30 minutes</option><option value="45">45 minutes</option><option value="60">60 minutes</option></select></label><label>Focus<select id="kpFocus"><option value="balanced">Balanced whole body</option><option value="vtaper">V-taper & forearms</option><option value="core">Core & stability</option></select></label></div><p>Training days · choose 2–5</p><div id="kpDays">'+weekdays.map(d=>'<label><input type="checkbox" value="'+d+'">'+d.slice(0,3)+'</label>').join("")+'</div><p id="kpPlanMessage" class="kp-note" role="status"></p><div id="routineDays"></div>';
 const level=$("#routineLevel"),mode=$("#routineMode"),minutes=$("#kpMinutes"),focus=$("#kpFocus"),dayInputs=[...$("#kpDays").querySelectorAll("input")],target=$("#routineDays");
 level.value=prefs.level;mode.value=prefs.mode;minutes.value=String(prefs.minutes);focus.value=prefs.focus;dayInputs.forEach(x=>x.checked=prefs.days.includes(x.value));
 let week=[],session=null,engine=null,owner=null,interval=null,saving=false,saved=false;
 const screen=document.createElement("section");screen.id="sessionView";screen.className="view";host.parentElement.append(screen);
 const format=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 const exById=Object.fromEntries(exercises.map(x=>[x.id,x]));
 function renderPlan(){
 const chosen=dayInputs.filter(x=>x.checked).map(x=>x.value);
 if(chosen.length<2||chosen.length>5){$("#kpPlanMessage").textContent="Choose between two and five training days.";return}
 $("#kpPlanMessage").textContent="";
 prefs={level:level.value,mode:mode.value,minutes:Number(minutes.value),focus:focus.value,days:chosen};
 try{localStorage.setItem("kinetiq.weekly.settings.v1",JSON.stringify(prefs))}catch{}
 week=buildWeeklyPlan(exercises,{...prefs,goal:state.plan});
 const label={build:"Muscle gain",lose:"Fat loss support",fitness:"General fitness"}[state.plan]||"Muscle gain";
 target.innerHTML='<div class="kp-week-summary"><span>'+label+'</span><span>'+chosen.length+' training days</span><span>'+prefs.minutes+' min target</span><span>'+ (7-chosen.length)+' rest days</span></div><p class="kp-note">Estimated times include warm-up, rest and cool-down; actual times vary. '+(prefs.mode==="bodyweight"?"No-equipment pulling resistance is limited; use dumbbells or gym equipment for stronger back development. ":"")+(state.plan==="lose"?"Strength work supports muscle retention; nutrition and overall activity determine fat loss. ":"")+'Keep at least 1–3 good reps in reserve.</p>'+(session&&!saved?'<button class="primary-btn" type="button" data-kp-resume>Resume current session</button>':'')+weekdays.map(day=>{const d=week.find(x=>x.day===day);if(!d)return '<article class="kp-day kp-rest"><div><span class="kp-tag">'+day+'</span><h3>Rest & recovery</h3><p>Easy movement or rest as needed.</p></div></article>';return '<article class="kp-day"><div><span class="kp-tag">'+d.day+'</span><h3>'+esc(d.title)+'</h3><p>'+d.rows.length+' exercises · approx. '+d.estimated+' min · '+d.rows.reduce((n,x)=>n+x.sets,0)+' sets</p><p>'+d.rows.map(x=>esc(exById[x.id].name)).join(' · ')+'</p></div><button type="button" class="primary-btn" data-kp-session="'+d.day+'" '+(!d.rows.length?"disabled":"")+'>Open session →</button></article>'}).join("");
 target.querySelectorAll("[data-kp-session]").forEach(b=>b.onclick=()=>openSession(week.find(d=>d.day===b.dataset.kpSession)));
 const resume=target.querySelector("[data-kp-resume]");if(resume)resume.onclick=()=>{setView("session");tick()};
 }
 const caution=ex=>ex.id==="neck-isometric"?"Use gentle hand resistance only; keep your head neutral. Stop for pain or dizziness.":ex.id==="renegade-row"||ex.id==="db-plank-drag"?"Use stable non-rolling weights and a wide base. Do not rotate the hips.":ex.category==="mobility"?"Move slowly in a comfortable range; never force a stretch.":ex.equipment==="machine"?"Adjust seat and pads, check the weight pin, and control the return.":ex.equipment==="barbell"?"Use suitable rack safeties or a spotter when needed. Learn the movement with a light load.":ex.equipment==="dumbbell"?"Use a load you can control throughout. Avoid swinging and dropping weights.":"Maintain controlled alignment and breathe normally. Use an easier variation if form breaks down.";
 function renderSession(){
 const snap=engine.snapshot();
 screen.innerHTML='<div class="kp-top"><div><button type="button" class="kp-secondary" data-kp-action="back">← My plans</button><p class="eyebrow" style="margin-top:16px">'+esc(session.day)+' · GUIDED SESSION</p><h1>'+esc(session.title)+'</h1><p>Warm up '+Math.round(session.warm/60)+' min before starting · cool down '+Math.round(session.cool/60)+' min after training.</p></div><span class="kp-tag">'+session.rows.length+' EXERCISES</span></div><div class="kp-panel"><div class="kp-stats"><div><small>Session time</small><strong id="kpElapsed">0:00</strong></div><div><small>Completed sets</small><strong id="kpCompleted">0 / '+snap.total+'</strong></div><div><small>Rest remaining</small><strong id="kpRest">0:00</strong></div></div><div class="kp-progress"><i id="kpProgress"></i></div><div class="kp-restline"><span id="kpTimerMessage" class="kp-status" aria-live="polite">Ready when you are.</span><button class="kp-secondary" type="button" data-kp-action="skip" id="kpSkipRest" hidden>End rest early</button></div></div><div id="kpExercises">'+engine.rows.map((row,i)=>{const ex=exById[row.id];return '<article class="kp-panel kp-ex"><div><span class="kp-tag">EXERCISE '+String(i+1).padStart(2,"0")+'</span><h3><button type="button" class="kp-name" data-kp-action="form" data-index="'+i+'">'+esc(ex.name)+' ↗</button></h3><p>'+row.sets+' sets × '+esc(row.reps)+' · '+row.rest+' sec rest · '+esc(ex.muscle.join(", "))+'</p><div class="kp-setdots" id="kpSets'+i+'"></div></div><div class="kp-action"><strong id="kpTime'+i+'" style="font-variant-numeric:tabular-nums">0:00</strong><button type="button" class="primary-btn" id="kpStart'+i+'" data-kp-action="start" data-index="'+i+'">Start set</button><button type="button" class="kp-secondary" data-kp-action="form" data-index="'+i+'">View full form</button></div><details class="kp-details"><summary>Technique & precautions</summary><p>'+esc(ex.description)+'</p><p><strong>How to perform:</strong> '+esc(ex.cue)+'</p><p><strong>Watch out:</strong> '+esc(caution(ex))+' Stop if you feel sharp pain, chest pain or dizziness. Do not rush to beat the timer. Keep breathing: exhale during the effort and inhale on the return for most repetitions. For holds, breathe continuously. Choose a load that leaves 1–3 good repetitions in reserve.</p></details></article>'}).join("")+'</div><div class="kp-panel kp-footer"><button type="button" class="primary-btn" id="kpFinish" data-kp-action="finish">Finish workout & save</button><span id="kpSaveStatus" role="status" class="kp-status"></span><button type="button" class="kp-secondary" id="kpDiscard" data-kp-action="discard">Discard session</button></div>';
 tick();
 }
 function tick(){
 if(!engine||!$("#kpElapsed"))return;const s=engine.snapshot();
 $("#kpElapsed").textContent=format(s.elapsed);$("#kpCompleted").textContent=s.completed+" / "+s.total;$("#kpRest").textContent=format(s.rest);$("#kpDiscard").textContent=s.status==="finished"?"Return to plans":"Discard session";$("#kpDiscard").disabled=saving;$("#kpProgress").style.width=(s.total?100*s.completed/s.total:0)+"%";
 const msg=s.status==="finished"?"Workout ended.":s.active?"Set in progress. Finish when your reps are complete.":s.rest?"Recover before the next set.":s.completed===s.total?"All sets complete. Cool down and save.":"Ready for the next set.";
 if($("#kpTimerMessage").textContent!==msg)$("#kpTimerMessage").textContent=msg;
 $("#kpSkipRest").hidden=!s.rest;$("#kpFinish").disabled=saving||saved||!!s.active||s.completed===0;
 engine.rows.forEach((row,i)=>{const active=s.active?.index===i,btn=$("#kpStart"+i),dots=$("#kpSets"+i),html=Array.from({length:row.sets},(_,n)=>'<span class="'+(n<row.done?"done":"")+'">'+(n<row.done?"✓ ":"")+"Set "+(n+1)+(row.records[n]!==undefined?" · "+format(row.records[n]):"")+'</span>').join("");
 if(dots.innerHTML!==html)dots.innerHTML=html;
 $("#kpTime"+i).textContent=format(row.elapsed+(active?s.active.seconds:0));
 btn.textContent=row.done===row.sets?"Completed ✓":active?"Finish set "+(row.done+1):"Start set "+(row.done+1);
 btn.disabled=s.status==="finished"||row.done>=row.sets||(!active&&(!!s.active||s.rest>0));
 });
 }
 function openSession(plan){
 if(!plan||!plan.rows.length)return;
 if(saving)return;if(session&&!saved&&engine.snapshot().status!=="finished"){setView("session");tick();return;}
 hideToast();session=plan;engine=workoutClock(plan);owner=signedIn();saving=false;saved=false;clearInterval(interval);renderSession();setView("session");interval=setInterval(tick,250);renderPlan();
 }
 screen.addEventListener("click",async e=>{
 const b=e.target.closest("[data-kp-action]");if(!b||!engine)return;const action=b.dataset.kpAction,i=Number(b.dataset.index);
 if(action==="back"){setView("plans");renderPlan();return}
 if(action==="discard"){if(saving)return;const s=engine.snapshot();if(s.status!=="finished"&&(s.active||s.completed)&&!window.confirm("Discard this workout without saving?"))return;clearInterval(interval);session=null;engine=null;saved=false;screen.replaceChildren();setView("plans");renderPlan();return}
 if(action==="form"){const row=engine.rows[i];if(row){openExercise(row.id);$("#modalSets").textContent=row.sets;$("#modalReps").textContent=row.reps;$("#modalRest").textContent=row.rest+" sec";$("#modalCue").textContent+=" "+caution(exById[row.id])+" Breathe normally; stop for sharp pain or dizziness." ;}return}
 if(action==="skip"){engine.skipRest();tick();return}
 if(action==="start"){const s=engine.snapshot();if(s.active?.index===i){if(!engine.finish(i)){ $("#kpSaveStatus").textContent="Let at least one second elapse before finishing a set.";return }}else engine.start(i);$("#kpSaveStatus").textContent="";tick();return}
 if(action==="finish"){
 const s=engine.snapshot();if(saving||saved||s.active||!s.completed)return;
 if(s.status!=="finished"&&s.completed<s.total&&!window.confirm("Some sets are incomplete. Finish and save this partial workout?"))return;
 if(s.status!=="finished"&&!engine.end())return;
 saving=true;tick();clearInterval(interval);
 const entry={date:new Date().toISOString(),seconds:Math.min(86400,Math.max(1,engine.snapshot().elapsed))};
 try{
 if(owner){saved=await saveCloudSession(entry,owner);$("#kpSaveStatus").textContent=saved?"Session duration saved to your cloud account.":"Cloud save not confirmed. Check Progress before repeating a save.";}
 else{state.sessions.push({plan:session.day+" · "+session.title,seconds:entry.seconds,endedAt:entry.date,sets:engine.rows.map(x=>({id:x.id,done:x.done,seconds:x.elapsed,records:x.records}))});localStorage.setItem(sessionKey,JSON.stringify(state.sessions));saved=true;renderProgress();$("#kpSaveStatus").textContent="Workout and set timings saved on this device.";}
 }catch{$("#kpSaveStatus").textContent="Workout save could not be confirmed."}
 finally{saving=false;if(!saved){$("#kpFinish").textContent="Save not confirmed";saved=true;}tick();renderPlan()}
 }
 });
 [level,mode,minutes,focus].forEach(x=>x.addEventListener("change",renderPlan));mode.addEventListener("change",()=>{if(mode.value==="gym"&&minutes.value==="20"){minutes.value="45";renderPlan()}});dayInputs.forEach(x=>x.addEventListener("change",renderPlan));window.kinetiqRefreshWeeklyPlan=renderPlan;renderPlan();
}

const todayLabel = $('#todayLabel');
if (todayLabel) todayLabel.textContent = new Intl.DateTimeFormat('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' }).format(new Date()).toUpperCase();
try{bindEvents();}catch(e){console.error('Navigation initialization failed',e);}
try{initMuscleFilter();resetExerciseFilters();}catch(e){console.error('Exercise library initialization failed',e);}
try{renderProgress();}catch(e){console.error('Progress initialization failed',e);}
try{initRoutineBuilder();}catch(e){console.error('Workout plan initialization failed',e);}
try{installIntegration();}catch(e){console.error('Account initialization failed',e);const n=document.getElementById('authMessage');if(n)n.textContent='Account initialization failed. Please reload the app or contact support.';}

function nutritionStudio(){
const foods=[
["egg","Egg / മുട്ട","1 large, boiled (50 g)",72,6.3,.4,4.8,8,"protein","egg"],
["soy","Soya chunks / സോയ","50 g dry, before soaking",172,26,16,.5,9,"protein","veg"],
["chicken","Chicken breast / ചിക്കൻ","100 g cooked, skinless",165,31,0,3.6,40,"protein","meat"],
["sardine","Sardines / മത്തി","100 g cooked edible portion",208,25,0,11,30,"protein","meat"],
["mackerel","Mackerel / അയല","100 g cooked edible portion",205,23,0,12,35,"protein","meat"],
["tuna","Tuna / ചൂര","100 g cooked",130,29,0,1,45,"protein","meat"],
["dal","Lentils / പരിപ്പ്","150 g cooked, plain",174,13.5,30,.6,10,"protein","veg"],
["chana","Chickpeas / കടല","150 g cooked, plain",246,13.3,41,3.9,12,"protein","veg"],
["moong","Green gram / ചെറുപയർ","150 g cooked",158,10.5,29,.6,11,"protein","veg"],
["rajma","Kidney beans / രാജ്മ","150 g cooked",191,13,34,.8,13,"protein","veg"],
["milk","Toned milk / പാൽ","250 ml",145,8,12,7.5,16,"protein","veg"],
["curd","Plain curd / തൈര്","200 g, unsweetened",122,7,9,6.5,18,"protein","veg"],
["paneer","Paneer / പനീർ","100 g",265,18,3,21,45,"protein","veg"],
["tofu","Tofu / ടോഫു","100 g firm",120,13,3,7,35,"protein","veg"],
["roastchana","Roasted chana / പൊട്ടുകടല","50 g",185,10,30,3,10,"protein","veg"],
["rice","Matta rice / മട്ട അരി","150 g cooked",195,4,42,.5,4,"carbs","veg"],
["chapati","Chapati / ചപ്പാത്തി","1 medium, no added oil",105,3.5,21,1,3,"carbs","veg"],
["oats","Oats / ഓട്സ്","50 g dry",190,6.5,33,3.5,10,"carbs","veg"],
["puttu","Puttu / പുട്ട്","100 g prepared, light coconut",175,3,34,3.5,8,"carbs","veg"],
["idli","Idli / ഇഡലി","2 medium (100 g)",145,5,29,1,9,"carbs","veg"],
["dosa","Plain dosa / ദോശ","1 medium (100 g), lightly oiled",170,4,28,5,12,"carbs","veg"],
["appam","Appam / അപ്പം","1 medium (80 g)",125,2,25,2,9,"carbs","veg"],
["tapioca","Tapioca / കപ്പ","150 g boiled",168,1,40,.3,7,"carbs","veg"],
["potato","Potato / ഉരുളക്കിഴങ്ങ്","150 g boiled",131,3,30,.2,7,"carbs","veg"],
["sweetpotato","Sweet potato / മധുരക്കിഴങ്ങ്","150 g boiled",114,2,27,.2,10,"carbs","veg"],
["bread","Whole wheat bread / ബ്രെഡ്","2 slices (60 g)",150,6,26,2.5,12,"carbs","veg"],
["banana","Banana / പഴം","1 medium (118 g edible)",105,1.3,27,.4,8,"fruitveg","veg"],
["papaya","Papaya / പപ്പായ","150 g edible",65,.7,16,.4,10,"fruitveg","veg"],
["guava","Guava / പേരയ്ക്ക","100 g edible",68,2.6,14,1,10,"fruitveg","veg"],
["orange","Orange / ഓറഞ്ച്","1 medium (130 g edible)",62,1.2,15,.2,12,"fruitveg","veg"],
["veg","Mixed vegetables / പച്ചക്കറി","150 g cooked, no added oil",60,3,12,.5,12,"fruitveg","veg"],
["greens","Leafy greens / ചീര","100 g cooked, no added oil",35,3,5,.5,8,"fruitveg","veg"],
["cucumber","Cucumber / വെള്ളരി","150 g raw",23,1,5,.2,7,"fruitveg","veg"],
["peanuts","Peanuts / നിലക്കടല","30 g unsalted",170,7.7,5,14.5,6,"fat","veg"],
["sesame","Sesame / എള്ള്","15 g",86,2.7,3.5,7.5,5,"fat","veg"],
["cashew","Cashews / കശുവണ്ടി","25 g unsalted",138,4.5,7.5,11,24,"fat","veg"],
["almond","Almonds / ബദാം","25 g",145,5.3,5.4,12.5,25,"fat","veg"],
["coconut","Coconut / തേങ്ങ","25 g fresh flesh",89,.8,4,8.4,6,"fat","veg"],
["oil","Cooking oil / എണ്ണ","5 g (1 tsp approx.)",45,0,0,5,2,"fat","veg"],
["flax","Flaxseed / ചണവിത്ത്","15 g ground",80,2.7,4.3,6.3,5,"fat","veg"],
["urad","Black gram / ഉഴുന്ന്","150 g cooked",174,11,31,1,12,"protein","veg"],
["cowpea","Cowpea / വൻപയർ","150 g cooked",174,11.6,31,0.8,12,"protein","veg"],
["masoor","Red lentils / മസൂർ പരിപ്പ്","150 g cooked",174,13.5,30,0.6,11,"protein","veg"],
["sprouts","Mung sprouts / മുളപ്പിച്ച പയർ","100 g cooked",35,3,6,0.2,8,"protein","veg"],
["eggwhite","Egg whites / മുട്ടയുടെ വെള്ള","2 large, cooked",34,7.2,0.5,0.1,16,"protein","egg"],
["chickenthigh","Chicken thigh / കോഴിത്തുട","100 g cooked skinless",179,25,0,8,32,"protein","meat"],
["prawns","Prawns / ചെമ്മീൻ","100 g cooked",99,24,0.2,0.3,55,"protein","meat"],
["tilapia","Tilapia / തിലാപ്പിയ","100 g cooked",128,26,0,2.7,32,"protein","meat"],
["beef","Lean beef / ബീഫ്","100 g cooked",200,28,0,9,55,"protein","meat"],
["yogurt","High-protein plain yogurt / തൈര്","150 g",100,15,6,1,45,"protein","veg"],
["buttermilk","Buttermilk / മോര്","250 ml, unsweetened",80,5,9,2,10,"protein","veg"],
["soybeans","Soybeans / സോയാബീൻസ്","100 g cooked",172,18,8,9,14,"protein","veg"],
["ragi","Ragi / കൂവരക്","50 g dry flour",168,3.7,36,1.3,7,"carbs","veg"],
["poha","Poha / അവൽ","50 g dry",180,3.5,40,0.6,7,"carbs","veg"],
["upma","Upma / ഉപ്പുമാവ്","150 g prepared",220,5,37,6,13,"carbs","veg"],
["idiyappam","Idiyappam / ഇടിയപ്പം","100 g cooked",150,3,33,0.4,9,"carbs","veg"],
["millet","Millet / ചെറുധാന്യം","150 g cooked",179,5,35,1.5,10,"carbs","veg"],
["corn","Sweet corn / ചോളം","100 g cooked",96,3.4,21,1.5,12,"carbs","veg"],
["barley","Barley / ബാർലി","150 g cooked",185,3.4,42,0.7,13,"carbs","veg"],
["wheat","Broken wheat / നുറുക്ക് ഗോതമ്പ്","150 g cooked",125,4.6,28,0.4,8,"carbs","veg"],
["apple","Apple / ആപ്പിൾ","150 g",78,0.4,21,0.3,25,"fruitveg","veg"],
["mango","Mango / മാങ്ങ","150 g edible",90,1.2,22.5,0.6,18,"fruitveg","veg"],
["watermelon","Watermelon / തണ്ണിമത്തൻ","200 g",60,1.2,15,0.3,10,"fruitveg","veg"],
["pineapple","Pineapple / കൈതച്ചക്ക","150 g",75,0.8,20,0.2,12,"fruitveg","veg"],
["carrot","Carrot / കാരറ്റ്","100 g cooked",35,0.8,8,0.2,8,"fruitveg","veg"],
["cabbage","Cabbage / കാബേജ്","150 g cooked",35,2,8,0.2,8,"fruitveg","veg"],
["beans","Green beans / ബീൻസ്","100 g cooked",35,1.9,8,0.3,10,"fruitveg","veg"],
["beet","Beetroot / ബീറ്റ്റൂട്ട്","100 g cooked",44,1.7,10,0.2,9,"fruitveg","veg"],
["pumpkin","Pumpkin / മത്തങ്ങ","150 g cooked",39,1.5,9,0.2,8,"fruitveg","veg"],
["tomato","Tomato / തക്കാളി","100 g",18,0.9,3.9,0.2,6,"fruitveg","veg"],
["sunflower","Sunflower seeds / സൂര്യകാന്തിവിത്ത്","20 g",117,4.2,4,10.3,12,"fat","veg"],
["pumpkinseed","Pumpkin seeds / മത്തങ്ങാവിത്ത്","20 g",112,6,2,9.8,18,"fat","veg"],
["walnut","Walnuts / വാൾനട്ട്","20 g",131,3,2.7,13,28,"fat","veg"],
["peanutbutter","Peanut butter / നിലക്കടല ബട്ടർ","20 g unsweetened",118,5,4,10,10,"fat","veg"],
["dates","Dates / ഈന്തപ്പഴം","30 g",84,0.7,22.5,0.1,10,"carbs","veg"],
["raisins","Raisins / ഉണക്കമുന്തിരി","30 g",90,0.9,24,0.2,12,"carbs","veg"]
,
["pathiri","Rice pathiri / പത്തിരി","1 medium (45 g), plain",92,1.5,20,0.3,4,"carbs","veg"],
["poori","Poori / പൂരി","1 medium (35 g), fried",110,2.5,15,4.5,7,"carbs","veg"],
["porotta","Kerala porotta / പൊറോട്ട","1 medium (80 g)",260,5,36,11,15,"carbs","veg"],
["masaladosa","Masala dosa / മസാല ദോശ","1 medium (180 g)",280,6,42,9,30,"carbs","veg"],
["neyappam","Neyyappam / നെയ്യപ്പം","1 medium (45 g)",150,1.5,24,5,10,"carbs","veg"],
["vada","Uzhunnu vada / ഉഴുന്നുവട","1 medium (50 g)",145,5,17,6,10,"carbs","veg"],
["pazhampori","Banana fritter / പഴംപൊരി","1 medium (75 g)",190,2,31,6,12,"carbs","veg"],
["kanji","Rice kanji / കഞ്ഞി","250 g thin cooked rice porridge",130,2.7,28,0.3,5,"carbs","veg"],
["neychoru","Ghee rice / നെയ്ച്ചോറ്","150 g cooked",260,4,42,8,18,"carbs","veg"],
["biriyani","Chicken biryani / ചിക്കൻ ബിരിയാണി","250 g cooked rice and chicken",430,20,52,16,70,"carbs","meat"],
["sambar","Sambar / സാമ്പാർ","150 g cooked",100,4.5,15,2.5,10,"protein","veg"],
["kadala_curry","Kadala curry / കടലക്കറി","150 g cooked with gravy",190,9,25,6,12,"protein","veg"],
["egg_curry","Egg curry / മുട്ടക്കറി","150 g gravy with 1 egg",165,8,9,11,15,"protein","egg"],
["fish_curry","Fish curry / മീൻകറി","150 g with 80 g edible fish",175,18,5,9,30,"protein","meat"],
["chicken_curry","Chicken curry / കോഴിക്കറി","150 g with 80 g edible chicken",210,20,6,12,35,"protein","meat"],
["beef_curry","Beef curry / ബീഫ് കറി","150 g cooked",240,22,6,14,45,"protein","meat"],
["omelette","Omelette / ഓംലെറ്റ്","1 egg with 5 g oil",117,6.3,0.4,9.8,10,"protein","egg"],
["avial","Avial / അവിയൽ","150 g cooked",145,4,16,8,15,"fruitveg","veg"],
["thoran","Thoran / തോരൻ","100 g cooked vegetables with coconut",105,3,10,6,10,"fruitveg","veg"],
["olan","Olan / ഓലൻ","150 g cooked",120,4,15,5,12,"fruitveg","veg"],
["coconut_chutney","Coconut chutney / തേങ്ങ ചമ്മന്തി","30 g prepared",85,1.3,4,7,5,"fat","veg"],
["tea","Milk tea / പാൽ ചായ","150 ml, 1 tsp sugar",65,1.8,10,2,8,"carbs","veg"],
["blacktea","Black tea / കട്ടൻ ചായ","150 ml, unsweetened",2,0,0.4,0,3,"carbs","veg"],
["sugar","Sugar / പഞ്ചസാര","5 g (1 tsp)",20,0,5,0,1,"carbs","veg"],
["ghee","Ghee / നെയ്യ്","5 g (1 tsp)",45,0,0,5,5,"fat","veg"],
["coconutmilk","Coconut milk / തേങ്ങാപ്പാൽ","50 ml full-fat",100,1,2,10,8,"fat","veg"],
["pappadam","Pappadam / പപ്പടം","1 small (10 g), fried",48,2,5,2,3,"carbs","veg"],
["payasam","Payasam / പായസം","150 ml prepared",220,4,36,7,25,"carbs","veg"],
["nendran","Nendran banana / നേന്ത്രപ്പഴം","100 g edible",122,1.3,32,0.4,9,"fruitveg","veg"],
["white_rice","White rice / വെള്ളച്ചോറ്","150 g cooked",195,4,42,0.4,4,"carbs","veg"]
].map(([id,name,portion,kcal,p,c,f,cost,group,diet])=>({id,name,portion,kcal,p,c,f,cost,group,diet}));
const byId=Object.fromEntries(foods.map(f=>[f.id,f]));
const recipes=[
[["Oats, milk & banana",[["oats",1],["milk",1],["banana",1],["peanuts",1]]],["Puttu & kadala",[["puttu",2],["chana",1],["guava",1]]],["Egg & chapati",[["egg",2],["chapati",3],["banana",1]]],["Idli & dal",[["idli",2],["dal",1],["curd",.5]]],["Soy & chapati",[["soy",1],["chapati",2],["banana",1],["oil",1]]],["Appam & egg",[["appam",3],["egg",2],["veg",1],["oil",1]]],["Dosa & green gram",[["dosa",2],["moong",1],["curd",.5]]]],
[["Rice, chicken & vegetables",[["rice",2],["chicken",1],["veg",1],["oil",1]]],["Rice & soy curry",[["rice",2],["soy",1],["greens",1],["oil",1]]],["Matta rice & sardines",[["rice",2],["sardine",1],["veg",1],["oil",1]]],["Rice, dal & curd",[["rice",2],["dal",1],["curd",1],["greens",1],["oil",1]]],["Rice & rajma",[["rice",2],["rajma",1],["veg",1],["oil",1]]],["Rice & mackerel",[["rice",2],["mackerel",1],["veg",1],["oil",1]]],["Chapati & tofu",[["chapati",3],["tofu",1.5],["veg",1],["oil",1]]],["Rice & egg curry",[["rice",2],["egg",3],["greens",1],["oil",1]]]],
[["Roasted chana & banana",[["roastchana",1],["banana",1],["peanuts",.5]]],["Curd & fruit",[["curd",1],["papaya",1],["peanuts",1]]],["Milk & banana",[["milk",1],["banana",1],["peanuts",1]]],["Egg & whole wheat toast",[["egg",2],["bread",1],["guava",1]]],["Green gram & fruit",[["moong",1],["orange",1],["peanuts",.5]]],["Soy & fruit",[["soy",.75],["guava",1],["peanuts",.5]]]],
[["Chapati & soy",[["chapati",3],["soy",1],["veg",1],["oil",1]]],["Chapati & chicken",[["chapati",3],["chicken",1],["greens",1],["oil",1]]],["Kappa & sardine",[["tapioca",2],["sardine",1],["veg",1],["oil",1]]],["Rice, green gram & peanuts",[["rice",1.5],["moong",1.5],["peanuts",.5],["greens",1],["oil",1]]],["Chapati & paneer",[["chapati",3],["paneer",1],["veg",1],["oil",1]]],["Rice & tuna",[["rice",2],["tuna",1],["veg",1],["oil",1]]],["Chapati & egg",[["chapati",3],["egg",2],["dal",.5],["veg",1],["oil",1]]],["Rice & chickpeas",[["rice",1.5],["chana",1],["curd",.5],["greens",1],["oil",1]]]]
];
const additionalRecipes=[[["Aval, milk & dates",[["poha",1],["milk",1],["dates",0.5],["peanuts",1]]],["Ragi porridge & banana",[["ragi",1],["milk",1],["banana",1],["peanutbutter",1]]],["Idiyappam & cowpea",[["idiyappam",2],["cowpea",1],["papaya",1]]],["Upma & boiled eggs",[["upma",1.5],["egg",2],["orange",1]]],["Dosa & urad",[["dosa",2],["urad",1],["buttermilk",1]]],["Broken wheat & soybeans",[["wheat",2],["soybeans",1],["banana",1]]]],[["Millet & chicken thigh",[["millet",2],["chickenthigh",1],["beans",1],["oil",1]]],["Rice & tilapia",[["rice",2],["tilapia",1],["cabbage",1],["oil",1]]],["Rice & cowpea",[["rice",2],["cowpea",1.5],["pumpkin",1],["oil",1]]],["Chapati & beef",[["chapati",3],["beef",1],["carrot",1],["oil",1]]],["Rice & prawns",[["rice",2],["prawns",1],["beet",1],["oil",1]]],["Millet & masoor",[["millet",2],["masoor",1.5],["greens",1],["oil",1]]],["Rice & soybeans",[["rice",2],["soybeans",1.5],["tomato",1],["oil",1]]],["Chapati & black gram",[["chapati",3],["urad",1.5],["cabbage",1],["oil",1]]]],[["Yogurt, mango & seeds",[["yogurt",1],["mango",1],["sunflower",1]]],["Corn & buttermilk",[["corn",1.5],["buttermilk",1],["peanuts",1]]],["Sprouts & roasted chana",[["sprouts",1],["roastchana",1],["guava",1]]],["Apple & peanut toast",[["apple",1],["bread",1],["peanutbutter",1]]],["Milk, dates & walnuts",[["milk",1],["dates",1],["walnut",0.5]]],["Watermelon & chana",[["watermelon",1],["roastchana",1],["pumpkinseed",0.5]]],["Curd, pineapple & seeds",[["curd",1],["pineapple",1],["sunflower",1]]]],[["Idiyappam & egg curry",[["idiyappam",2],["egg",2],["tomato",1],["oil",1]]],["Barley & chicken",[["barley",2],["chicken",1],["beans",1],["oil",1]]],["Rice & masoor dal",[["rice",1.5],["masoor",1.5],["cabbage",1],["oil",1]]],["Chapati & cowpea",[["chapati",3],["cowpea",1.5],["beet",1],["oil",1]]],["Sweet potato & tilapia",[["sweetpotato",2],["tilapia",1],["greens",1],["oil",1]]],["Millet & tofu",[["millet",2],["tofu",1.5],["carrot",1],["oil",1]]],["Rice & chickenthigh",[["rice",2],["chickenthigh",1],["pumpkin",1],["oil",1]]],["Broken wheat & black gram",[["wheat",2],["urad",1.5],["beans",1],["oil",1]]]]];
additionalRecipes.forEach((group,i)=>recipes[i].push(...group));
const affordableRecipes=[[["Ragi & green gram",[["ragi",1],["moong",0.5],["peanuts",0.5]]],["Aval & roasted chana",[["poha",1],["roastchana",0.5],["coconut",0.5]]],["Broken wheat & red lentils",[["wheat",1.5],["masoor",0.75],["oil",0.5]]],["Rice & boiled egg",[["rice",1.5],["egg",1],["greens",0.5]]],["Chapati & cowpea",[["chapati",2],["cowpea",0.75],["oil",0.5]]],["Puttu & green gram",[["puttu",1],["moong",0.75]]],["Oats & peanuts",[["oats",1],["peanuts",1],["banana",0.5]]]],[["Rice & red lentils",[["rice",2],["masoor",1],["cabbage",0.5],["oil",1]]],["Rice & black gram",[["rice",2],["urad",1],["greens",0.5],["oil",1]]],["Rice, cowpea & pumpkin",[["rice",2],["cowpea",1],["pumpkin",0.5],["oil",1]]],["Chapati, soy & cabbage",[["chapati",3],["soy",1],["cabbage",0.5],["oil",1]]],["Rice, egg & tomato",[["rice",2],["egg",1],["tomato",0.5],["oil",1]]],["Rice, soy & peanuts",[["rice",2],["soy",0.75],["peanuts",0.5],["oil",0.5]]]],[["Banana & roasted chana",[["banana",0.5],["roastchana",0.75]]],["Papaya & peanuts",[["papaya",0.5],["peanuts",0.75]]],["Boiled egg & banana",[["egg",1],["banana",0.5]]],["Aval & peanuts",[["poha",0.5],["peanuts",0.75]]],["Buttermilk & roasted chana",[["buttermilk",0.5],["roastchana",0.75]]],["Green gram & coconut",[["moong",0.5],["coconut",0.5]]],["Milk & roasted chana",[["milk",0.5],["roastchana",0.5]]]],[["Chapati & red lentils",[["chapati",3],["masoor",1],["oil",1]]],["Rice & black gram",[["rice",2],["urad",1],["cabbage",0.5],["oil",1]]],["Rice, cowpea & coconut",[["rice",2],["cowpea",1],["coconut",0.5],["oil",1]]],["Chapati & soybean curry",[["chapati",3],["soybeans",1],["oil",1]]],["Rice, egg & greens",[["rice",2],["egg",1],["greens",0.5],["oil",1]]],["Rice, chickpeas & pumpkin",[["rice",2],["chana",1],["pumpkin",0.5],["oil",1]]],["Broken wheat & soy",[["wheat",2],["soy",1],["oil",1]]]]];affordableRecipes.forEach((g,i)=>recipes[i].push(...g));
const keralaRecipes=[[["Pathiri & green gram",[["pathiri",2],["moong",1],["coconut",0.25]]],["Idli & sambar",[["idli",1],["sambar",1],["coconut_chutney",0.5]]],["Appam & kadala",[["appam",2],["kadala_curry",1]]],["Puttu & Nendran",[["puttu",1.5],["nendran",1],["milk",0.5]]],["Dosa & omelette",[["dosa",1],["omelette",1],["sambar",0.5]]],["Idiyappam & kadala",[["idiyappam",1.5],["kadala_curry",1]]],["Kanji & green gram",[["kanji",2],["moong",1],["coconut",0.5]]],["Pathiri & egg curry",[["pathiri",2],["egg_curry",1]]],["Poori & kadala",[["poori",2],["kadala_curry",1]]]],[["Matta rice, sambar & thoran",[["rice",2],["sambar",1],["thoran",1],["curd",0.5]]],["Rice & fish curry",[["rice",2],["fish_curry",1],["thoran",0.5]]],["Rice & chicken curry",[["rice",2],["chicken_curry",1],["cucumber",0.5]]],["Rice, kadala & avial",[["rice",2],["kadala_curry",1],["avial",0.5]]],["Rice, olan & green gram",[["rice",2],["olan",1],["moong",1]]],["White rice, dal & thoran",[["white_rice",2],["dal",1],["thoran",0.5]]]],[["Nendran & roasted chana",[["nendran",1],["roastchana",0.5]]],["Milk tea & boiled egg",[["tea",1],["egg",1]]],["Curd & Nendran",[["curd",0.5],["nendran",1]]],["Puttu & green gram snack",[["puttu",0.75],["moong",0.5]]],["Vada & buttermilk",[["vada",1],["buttermilk",1]]]],[["Pathiri & chicken curry",[["pathiri",3],["chicken_curry",1],["cucumber",0.5]]],["Pathiri & kadala",[["pathiri",3],["kadala_curry",1],["thoran",0.5]]],["Idiyappam & egg curry",[["idiyappam",1.5],["egg_curry",1]]],["Kanji, green gram & thoran",[["kanji",2],["moong",1],["thoran",0.5]]],["Appam & fish curry",[["appam",2],["fish_curry",1]]],["Kappa & fish curry",[["tapioca",2],["fish_curry",1],["greens",0.5]]],["Rice, sambar & curd",[["rice",1.5],["sambar",1],["curd",0.5]]]]];keralaRecipes.forEach((g,i)=>recipes[i].push(...g));
const zero=()=>({kcal:0,p:0,c:0,f:0,cost:0});
const sum=(a,b)=>Object.fromEntries(Object.keys(a).map(k=>[k,a[k]+b[k]]));
const calc=(items,prices={})=>items.reduce((t,[id,n])=>{const f=byId[id];return sum(t,{kcal:f.kcal*n,p:f.p*n,c:f.c*n,f:f.f*n,cost:(prices[id]??f.cost)*n})},zero());
function optimize({budget,target,diet="all",prices={},goal="build",economy=true,avoid=[],previous=[],excluded=[],cuisine="mixed"}){
if(!Number.isFinite(budget)||budget<=0)return null;
const allowed=id=>!excluded.includes(id)&&(diet==="all"||byId[id].diet==="veg"||(diet==="egg"&&byId[id].diet==="egg"));
const unitCost=id=>prices[id]??byId[id].cost;
const economyRecipes=[
 [["Chapati & dal",[["chapati",2],["dal",.5],["oil",1]]],["Rice, green gram & coconut",[["rice",1.5],["moong",.5],["coconut",.5]]],["Chapati & soy",[["chapati",2],["soy",.5],["oil",1]]]],
 [["Rice, soy & greens",[["rice",2],["soy",1],["greens",.5],["oil",1]]],["Rice & dal",[["rice",2],["dal",1],["greens",.5],["oil",1]]],["Rice & green gram",[["rice",2],["moong",1],["greens",.5],["oil",1]]]],
 [["Peanuts & roasted chana",[["peanuts",.5],["roastchana",.5]]],["Banana & peanuts",[["banana",.5],["peanuts",.5]]],["Roasted chana",[["roastchana",.5]]]],
 [["Rice, soy & vegetables",[["rice",2],["soy",1],["veg",.5],["oil",1]]],["Chapati & green gram",[["chapati",3],["moong",1],["greens",.5],["oil",1]]],["Rice, dal & peanuts",[["rice",2],["dal",1],["peanuts",.5],["oil",1]]]]
];
const fractions=[.25,.32,.15,.28];
const regional=new Set(keralaRecipes.flat().map(x=>x[0]));
const opts=recipes.map((group,i)=>[...(cuisine==="kerala"?keralaRecipes[i]:group),...economyRecipes[i]].filter(([,it])=>it.every(([id])=>allowed(id))).flatMap(([name,it])=>[.25,.5,.75,1,1.25,1.5,1.75,2].map(scale=>{
 const items=it.map(([id,n])=>[id,id==="egg"?Math.max(1,Math.round(n*scale)):n*scale]);
 if(items.some(([id,n])=>id==="soy"&&n>1.5||id==="egg"&&n>3))return null;
 return {name,items,total:calc(items,prices)};
}).filter(Boolean)));
const minRest=opts.map(o=>Math.min(...o.map(x=>x.total.cost)));
const score=(t,frac)=>{
 const dev=k=>Math.abs(t[k]-target[k]*frac)/Math.max(1,target[k]*frac);
 return dev("kcal")*(goal==="build"?8:goal==="lose"?4:6)+dev("p")*(goal==="lose"?9:goal==="build"?4.5:4)+dev("c")*(goal==="build"?2:1)+dev("f")*(goal==="maintain"?4:2)+(economy?t.cost/Math.max(1,budget)*.05:0);
};
const sig=meals=>meals.map(m=>m.name).join("|");
const penalty=meals=>{
 const protein=meals.map(m=>m.items.filter(([id])=>byId[id].group==="protein").sort((x,y)=>byId[y[0]].p*y[1]-byId[x[0]].p*x[1])[0]?.[0]).filter(Boolean);
 const count=new Map();for(const m of meals)for(const [id] of m.items)if(!["rice","chapati","oil"].includes(id))count.set(id,(count.get(id)||0)+1);
 const repeats=[...count.values()].reduce((n,x)=>n+Math.max(0,x-1),0);
 const produce=new Set(meals.flatMap(m=>m.items.filter(([id])=>byId[id].group==="fruitveg").map(([id])=>id))).size;
 const soy=meals.reduce((v,m)=>v+m.items.filter(([id])=>id==="soy").reduce((n,[,q])=>n+q,0),0);
 return (protein.length-new Set(protein).size)*.65+repeats*.23+Math.max(0,soy-1.5)*.8-produce*(goal==="maintain"?.35:goal==="lose"?.30:.16)+meals.filter(m=>avoid.includes(m.name)).length*.35+(cuisine==="kerala"?meals.filter(m=>!regional.has(m.name)).length*.5:0);
};
let beam=[{total:zero(),meals:[]}],frac=0;
for(let i=0;i<4;i++){
 frac+=fractions[i];const reserve=minRest.slice(i+1).reduce((a,b)=>a+b,0);const next=[];
 for(const b of beam)for(const m of opts[i]){
  const total=sum(b.total,m.total);if(total.cost+reserve>budget+1e-8)continue;
  const meals=[...b.meals,m];next.push({total,meals,score:score(total,frac)+penalty(meals)});
 }
 next.sort((a,b)=>a.score-b.score||a.total.cost-b.total.cost);
 const seen=new Map();beam=[];for(const b of next){const k=sig(b.meals),count=seen.get(k)||0;if(count>=3)continue;seen.set(k,count+1);beam.push(b);if(beam.length>=160)break}
 if(!beam.length)break;
}
if(beam.length){
 const seen=new Set(),unique=beam.filter(x=>{const k=sig(x.meals);if(seen.has(k))return false;seen.add(k);return true});
 const unseen=unique.filter(x=>!previous.includes(sig(x.meals)));
 const close=unseen.filter(x=>x.score<=unique[0].score+1.25);const best=(close.length?close:unseen.length?unseen:unique)[0];
 return {...best,partial:best.total.kcal<target.kcal*.9||best.total.p<target.p*.9,basket:false,repeatedMenu:previous.includes(sig(best.meals))};
}
// Below even the smallest meal combination: estimate a partial ingredient basket.
// Fractions represent household ingredient cost, not a promise of retail pack availability.
const staples=foods.filter(f=>allowed(f.id)&&f.group!=="fat"&&f.id!=="egg"&&f.kcal>0);
const candidates=[];
for(const f of staples){
 const cost=unitCost(f.id);const n=Math.min(2,cost===0?1:Math.floor((budget/cost+1e-10)*1000)/1000);
 if(n<=0)continue;
 const items=[[f.id,n]],total=calc(items,prices);
 if(total.cost<=budget+1e-8)candidates.push({name:"Affordable ingredient option",items,total});
}
for(const base of economyRecipes.flat()){
 if(!base[1].every(([id])=>allowed(id)))continue;
 const t=calc(base[1],prices);const scale=Math.min(1,t.cost===0?1:budget/t.cost);
 const items=base[1].map(([id,n])=>[id,Math.floor(n*scale*1000+1e-9)/1000]).filter(([,n])=>n>0);
 if(items.length){const total=calc(items,prices);if(total.cost<=budget+1e-8)candidates.push({name:base[0],items,total});}
}
candidates.sort((a,b)=>score(a.total,1)-score(b.total,1)||b.total.cost-a.total.cost);
const best=candidates.find(x=>!previous.includes(x.name+"|"+x.items.map(([id])=>id).join(",")))||candidates[0];return {meals:best?[best]:[],total:best?best.total:zero(),partial:true,basket:true};
}
function estimateEnergy({weight,height,age,sex,activity}){
 if(![weight,height,age,activity].every(Number.isFinite)||weight<35||weight>250||height<130||height>220||age<19||age>78||!["male","female"].includes(sex)||![1.2,1.375,1.55,1.725,1.9].includes(activity))return null;
 const bmi=weight/((height/100)**2),bmr=Math.round(10*weight+6.25*height-5*age+(sex==="male"?5:-161)),maintenance=Math.round(bmr*activity);
 const build=maintenance+250,lose=bmi<18.5?maintenance:Math.min(maintenance,Math.max(sex==="male"?1500:1200,bmr,maintenance-250));
 return {bmi,bmr,maintenance,build,lose:Math.round(lose),lossAllowed:bmi>=18.5&&lose<maintenance};
}
const targetFor=(maintenance,weight,goal,energy=null)=>{const kcal=Math.round(energy?(goal==="build"?energy.build:goal==="lose"?energy.lose:energy.maintenance):(goal==="build"?maintenance+250:goal==="lose"?Math.max(1500,maintenance-250):maintenance));const p=Math.round(weight*(goal==="lose"?1.8:goal==="build"?1.6:1.4)),f=Math.round(kcal*.28/9),c=Math.max(0,Math.round((kcal-4*p-9*f)/4));return {kcal,p,c,f}};
function foodUnits(f){
 const weight=f.portion.match(/(\d+(?:\.\d+)?)\s*(g|ml)\b/i);
 const units=[{key:"serving",label:"Serving ("+f.portion+")",factor:1}];
 if(weight&&f.id!=="omelette")units.push({key:weight[2].toLowerCase(),label:weight[2].toLowerCase(),factor:1/Number(weight[1])});
 const count=f.portion.match(/^(\d+)\s+(?:large|medium|small|slices?)\b/i);
 if(count)units.push({key:"piece",label:"Piece / count",factor:1/Number(count[1])});
 if(f.id==="idiyappam")units.push({key:"piece",label:"Piece (approx. 50 g)",factor:.5});
 if(f.id==="omelette"||f.id==="chapati") {if(!units.some(u=>u.key==="piece"))units.push({key:"piece",label:"Piece / count",factor:1});}
 return units;
}
function diaryTotals(rows,prices={}){
 const items=rows.map(row=>{const f=byId[row.id];const u=f&&foodUnits(f).find(x=>x.key===row.unit);if(!u||!Number.isFinite(row.qty)||row.qty<=0)throw Error("Invalid food or portion");return [row.id,row.qty*u.factor]});
 return calc(items,prices);
}
return {foods,recipes,calc,optimize,targetFor,estimateEnergy,foodUnits,diaryTotals};
}
function mountNutritionStudio(){
const host=document.querySelector("#nutritionView");if(!host||host.querySelector("#nutritionStudio"))return;
const model=nutritionStudio(),prices={};const $n=s=>host.querySelector(s);
const style=document.createElement("style");style.textContent=`#nutritionView .nutrition-summary,#nutritionView .meal-grid,#nutritionView>.section-heading{display:none}#nutritionStudio{display:grid;gap:18px;margin:20px 0 36px;color:#f2f3ef}#nutritionStudio *{box-sizing:border-box}#nutritionStudio .ns-panel{background:#141719;border:1px solid #2b3032;border-radius:16px;padding:20px;min-width:0}#nutritionStudio h2,#nutritionStudio h3{margin:0 0 7px}#nutritionStudio p{color:#a6ada9;line-height:1.55;font-size:13px;margin:6px 0}#nutritionStudio .ns-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px;margin:16px 0}#nutritionStudio label{display:grid;gap:6px;color:#c6cbc6;font-size:12px}#nutritionStudio input,#nutritionStudio select{border:1px solid #3c4140;border-radius:9px;background:#0e1112;color:#f2f3ef;padding:10px 11px;width:100%;min-width:0;font:inherit}#nutritionStudio .ns-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:10px;margin:12px 0}#nutritionStudio .ns-metric{border:1px solid #2b3032;background:#101314;padding:13px;border-radius:11px}#nutritionStudio .ns-metric strong{display:block;font-size:23px;margin:5px 0;font-variant-numeric:tabular-nums}#nutritionStudio .ns-metric small{color:#a4ada6;font-size:11px}#nutritionStudio .ns-bar{height:4px;background:#303635;border-radius:10px;margin-top:8px;overflow:hidden}#nutritionStudio .ns-bar i{display:block;height:100%;background:#bafd35}#nutritionStudio .ns-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center}#nutritionStudio .ns-btn{border:1px solid #3e4932;padding:10px 16px;background:#bafd35;color:#11170b;border-radius:9px;font-weight:700;cursor:pointer}#nutritionStudio .ns-btn.secondary{background:#1b211b;color:#d2f8a1}#nutritionStudio .ns-scroll{overflow:auto;max-width:100%}#nutritionStudio table{width:100%;border-collapse:collapse;min-width:620px;text-align:left;font-size:12px}#nutritionStudio th,#nutritionStudio td{padding:10px 8px;border-bottom:1px solid #2a3031;vertical-align:top}#nutritionStudio th{color:#acb6ac;font-size:11px;font-weight:600}#nutritionStudio td small{display:block;color:#a2aaa4;margin-top:4px}#nutritionStudio td input{width:68px;padding:6px}#nutritionStudio .ns-meal{border:1px solid #2b3032;border-radius:12px;padding:14px;margin:10px 0}#nutritionStudio .ns-meal-head{display:flex;justify-content:space-between;align-items:start;gap:8px}#nutritionStudio .ns-price{color:#c3fb68;font-weight:700;white-space:nowrap}#nutritionStudio .ns-tag{display:inline-block;padding:4px 8px;background:#283122;color:#cef2a3;border-radius:6px;font-size:10px}#nutritionStudio a{color:#c3fb68;text-decoration:underline}#nutritionStudio .ns-alert{color:#f3c58b}#nutritionStudio .ns-filter{display:grid;grid-template-columns:2fr 1fr 1fr;gap:9px;margin:12px 0}#nutritionStudio .ns-food-name{font-weight:650}#nutritionStudio .ns-totals{font-weight:700}#nutritionStudio button:focus-visible,#nutritionStudio input:focus-visible,#nutritionStudio select:focus-visible{outline:2px solid #bafd35;outline-offset:2px}@media(max-width:650px){#nutritionStudio .ns-panel{padding:13px}#nutritionStudio .ns-filter{grid-template-columns:1fr 1fr}#nutritionStudio .ns-filter label:first-child{grid-column:1/-1}#nutritionStudio .ns-metric strong{font-size:19px}#nutritionStudio .ns-fields{grid-template-columns:repeat(2,minmax(0,1fr))}}`;
style.textContent+=`#nutritionStudio [hidden]{display:none!important}#nutritionStudio .ns-navigation{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}#nutritionStudio .ns-navigation button{text-align:left;background:#141719;border:1px solid #343b35;padding:16px;border-radius:12px;color:#e8ece7;cursor:pointer}#nutritionStudio .ns-navigation button[aria-pressed=true]{border-color:#bafd35;background:#20291b}#nutritionStudio .ns-navigation button strong,#nutritionStudio .ns-navigation button small{display:block}#nutritionStudio .ns-navigation button small{color:#a6ada9;margin-top:5px;font-size:11px}#nutritionStudio .ns-fields{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}#nutritionStudio .ns-step{margin:18px 0 12px;padding-top:18px;border-top:1px solid #2b3032}#nutritionStudio .ns-explanation{margin:10px 0 18px;color:#b8c3b8;font-size:12px}#nutritionStudio summary{cursor:pointer}#nutritionStudio .ns-result-actions{margin:14px 0}#nutritionStudio .ns-diary-input{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:18px 0;align-items:end}#nutritionStudio .ns-diary-input button{min-height:42px}#nutritionStudio .ns-diary-remove{background:transparent;color:#e4a695;border:1px solid #62504b;border-radius:6px;padding:6px 10px;cursor:pointer}#nutritionStudio .ns-meal summary{font-weight:650;color:#e9eee7}#nutritionStudio .ns-meal details{margin-top:10px}#nutritionStudio .ns-actions button{min-height:42px}#nutritionStudio .ns-metrics{grid-template-columns:repeat(auto-fit,minmax(145px,1fr))}@media(max-width:650px){#nutritionStudio .ns-navigation{grid-template-columns:1fr}#nutritionStudio .ns-navigation button{padding:12px}#nutritionStudio .ns-fields,#nutritionStudio .ns-diary-input{grid-template-columns:repeat(2,minmax(0,1fr))}#nutritionStudio .ns-diary-input label:nth-child(3){grid-column:1/-1}#nutritionStudio .ns-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}}`;
document.head.append(style);
const root=document.createElement("div");root.id="nutritionStudio";
root.innerHTML='<nav class="ns-navigation" aria-label="Nutrition tools"><button type="button" data-ns-tab="planner" aria-pressed="true"><strong>01 · Meal planner</strong><small>Your personal targets & budget</small></button><button type="button" data-ns-tab="diary" aria-pressed="false"><strong>02 · Food calculator</strong><small>Log what you actually eat</small></button><button type="button" data-ns-tab="library" aria-pressed="false"><strong>03 · Food library</strong><small>Compare foods & prices</small></button></nav><section class="ns-panel" data-ns-panel="planner"><span class="ns-tag">PERSONAL PROFILE</span><h2 style="margin-top:12px">Personal nutrition plan</h2><p>Step 1 · Enter your details. Your daily energy needs are estimated automatically.</p><form id="nsForm"><div class="ns-fields ns-profile"><label>Body weight (kg)<input id="nsWeight" type="number" min="35" max="250" step="0.1" value="64" required></label><label>Age (years)<input id="nsAge" type="number" min="19" max="78" value="22" required></label><label>Height (cm)<input id="nsHeight" type="number" min="130" max="220" step="0.1" value="175" required></label><label>Sex (for energy equation)<select id="nsSex"><option value="male">Male</option><option value="female">Female</option></select></label><label>Daily activity<select id="nsActivity"><option value="1.2">Mostly sitting</option><option value="1.375">Light activity</option><option value="1.55" selected>Moderate activity</option><option value="1.725">Very active</option><option value="1.9">Heavy physical work</option></select></label></div><div class="ns-step"><h3>Step 2 · Food & budget</h3><p>Choose a food preference and how much you want to spend per day.</p><div class="ns-fields"><label>Daily budget (₹)<input id="nsBudget" type="number" min="1" max="10000" step="1" value="150" required></label><label>Food preference<select id="nsDiet"><option value="all">All foods</option><option value="veg">Vegetarian (dairy)</option><option value="egg">Vegetarian + eggs</option></select></label><label>Menu style<select id="nsCuisine"><option value="mixed">Balanced Indian</option><option value="kerala">Kerala home food</option></select></label></div></div><details class="ns-explanation"><summary>How your calorie targets are calculated</summary><p>Automatic estimates use the Mifflin–St Jeor resting energy equation and activity multiplier, not BMI alone. Sample inputs are editable. Muscle gain adds 250 kcal; fat loss subtracts up to 250 kcal with safeguards. For healthy adults aged 19–78 only; not for pregnancy, eating disorders or medical diets. BMI is a screening measure, not a body fat measurement.</p></details><div class="ns-actions"><button class="ns-btn" type="button" id="nsGenerate">Generate budget meal plan</button></div><p id="nsActionStatus" role="status" aria-live="polite"></p><details style="margin:10px 0"><summary>Food preferences · exclude ingredients</summary><label>Optional exclusions<select id="nsExclude" multiple size="4" aria-label="Exclude foods"></select></label><p>Choose foods to omit. This is a preference filter, not an allergy-safety guarantee.</p></details></form></section><section class="ns-panel" data-ns-panel="planner"><h2>Your daily targets</h2><p>Estimated requirements for the selected goal.</p><div id="nsTargets"></div><details class="ns-explanation"><summary>View BMI, BMR and all goal calories</summary><div id="nsEnergy" aria-live="polite"></div></details></section><section class="ns-panel" data-ns-panel="planner"><div class="ns-meal-head"><div><h2>Daily meal plan</h2><p>Estimated home-cooked ingredient costs; excludes fuel, delivery and restaurant charges.</p></div><span class="ns-tag">BUDGET OPTIMIZED</span></div><div class="ns-actions ns-result-actions"><button class="ns-btn secondary" type="button" id="nsVariety">Different meals</button><button class="ns-btn secondary" type="button" id="nsCopy">Copy plan</button><button class="ns-btn secondary" type="button" id="nsCoach">Ask AI trainer</button></div><p id="nsResultStatus" role="status" aria-live="polite"></p><div id="nsPlan" aria-live="polite" tabindex="-1"></div><div id="nsCopyFallback" hidden><label>Copy this plan manually<textarea id="nsCopyText" readonly rows="8" style="width:100%;background:#101314;color:#f2f3ef;padding:10px"></textarea></label></div></section><section class="ns-panel" data-ns-panel="diary" hidden><h2>Daily food calculator</h2><p>Enter what you ate today, one food at a time. Select a meal, search for food, and enter the actual amount. No login needed.</p><div class="ns-diary-input"><label>Meal<select id="nsDiaryMeal"><option>Breakfast</option><option>Lunch</option><option>Snack</option><option>Dinner</option></select></label><label>Search food<input id="nsDiarySearch" placeholder="Dosa, pathiri, പുട്ട്…"></label><label>Food<select id="nsDiaryFood"></select></label><label>Unit<select id="nsDiaryUnit"></select></label><label>Quantity<input id="nsDiaryQty" type="number" min="0.01" max="10000" step="any" value="1"></label><button class="ns-btn" id="nsDiaryAdd" type="button">+ Add food</button></div><p id="nsDiaryPortion"></p><p id="nsDiaryStatus" role="status" aria-live="polite"></p><div id="nsDiaryTotals"></div><div id="nsDiaryRows"></div><div class="ns-actions"><button class="ns-btn secondary" id="nsDiaryClear" type="button">Clear food log</button></div><p>Prepared dishes use estimated recipe values. Oil, coconut, serving size and cooking methods change the result. Log extra oil or sugar only when not already included. This is a manual food log, not a medical assessment. Entries stay in this page until reload.</p></section><section class="ns-panel" data-ns-panel="library" hidden><h2>Food library</h2><p>Compare 106 foods by nutrients and cost per stated serving. Edit the ₹ value to reflect your local shop price; it will be used the next time you generate a plan.</p><div class="ns-filter"><label>Search food<input id="nsSearch" placeholder="Egg, rice, കടല…"></label><label>Nutrient group<select id="nsGroup"><option value="all">All foods</option><option value="protein">Protein-rich</option><option value="carbs">Carbohydrate-rich</option><option value="fat">Fat-rich</option><option value="fruitveg">Fruit & vegetables</option></select></label><label>Sort<select id="nsSort"><option value="name">Food name</option><option value="cost">Lowest cost</option><option value="protein">Highest protein</option><option value="value">Protein per rupee</option></select></label></div><div class="ns-scroll"><table><thead><tr><th>Food / portion</th><th>kcal</th><th>Protein g</th><th>Carbs g</th><th>Fat g</th><th>₹ / serving</th></tr></thead><tbody id="nsFoodRows"></tbody></table></div><p id="nsCount"></p><p>Approximate rounded food composition and example prices; cooking method, brand, edible yield and local prices vary. Food composition references: <a href="https://fdc.nal.usda.gov/" target="_blank" rel="noopener noreferrer">USDA FoodData Central</a> · <a href="https://www.nin.res.in/popular.html" target="_blank" rel="noopener noreferrer">ICMR-NIN</a>. Price reference: <a href="https://ecostat.kerala.gov.in/price-bulletin" target="_blank" rel="noopener noreferrer">Kerala retail price bulletin</a>. Values are illustrative estimates, not a live price feed.</p></section>';
host.append(root);
const round=n=>Math.round(n*10)/10;const portion=n=>Number(n.toFixed(3));const money=n=>"₹"+n.toFixed(2);const escape=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));let current=null,copyText="",avoid=[],previous=[],lastKey="",generation=0,menuHistory=[];
$n("#nsExclude").innerHTML=model.foods.map(f=>'<option value="'+f.id+'">'+escape(f.name)+'</option>').join("");
function renderFoods(){const q=$n("#nsSearch").value.toLowerCase().trim(),g=$n("#nsGroup").value,sort=$n("#nsSort").value;const cost=f=>prices[f.id]??f.cost;
const arr=model.foods.filter(f=>(g==="all"||g===f.group)&&f.name.toLowerCase().includes(q)).sort((a,b)=>sort==="cost"?cost(a)-cost(b):sort==="protein"?b.p-a.p:sort==="value"?b.p/Math.max(.01,cost(b))-a.p/Math.max(.01,cost(a)):a.name.localeCompare(b.name));
$n("#nsFoodRows").innerHTML=arr.map(f=>'<tr><td><span class="ns-food-name">'+escape(f.name)+'</span><small>'+escape(f.portion)+'</small></td><td>'+f.kcal+'</td><td>'+f.p+'</td><td>'+f.c+'</td><td>'+f.f+'</td><td><input aria-label="Price per serving: '+escape(f.name)+'" data-food-price="'+f.id+'" type="number" min="0" max="5000" step=".5" value="'+cost(f)+'"></td></tr>').join("")||'<tr><td colspan="6">No matching foods.</td></tr>';$n("#nsCount").textContent=arr.length+" / "+model.foods.length+" foods";}
function generate({alternative=false,manual=false}={}){if(!$n("#nsForm").reportValidity()){current=null;copyText="";$n("#nsActionStatus").textContent="Complete the highlighted fields to generate a plan.";$n("#nsPlan").textContent="Enter valid details above to refresh your plan.";$n("#nsResultStatus").textContent="Plan not generated.";return false;}const goal=state.nutrition||"build";const budget=Number($n("#nsBudget").value),weight=Number($n("#nsWeight").value),diet=$n("#nsDiet").value,energy=model.estimateEnergy({weight,height:Number($n("#nsHeight").value),age:Number($n("#nsAge").value),sex:$n("#nsSex").value,activity:Number($n("#nsActivity").value)});
if(!energy){current=null;copyText="";$n("#nsEnergy").replaceChildren();$n("#nsTargets").replaceChildren();$n("#nsPlan").textContent="Review your age, height, weight and activity.";return;}
const target=model.targetFor(energy.maintenance,weight,goal,energy);
$n("#nsEnergy").innerHTML='<div class="ns-metrics">'+[["BMI",energy.bmi.toFixed(1),""],["Resting energy",energy.bmr,"kcal"],["Fat loss",energy.lossAllowed?energy.lose:"Not advised",energy.lossAllowed?"kcal":""],["Maintenance",energy.maintenance,"kcal"],["Muscle gain",energy.build,"kcal"]].map(([l,v,u])=>'<div class="ns-metric"><small>'+l+'</small><strong>'+v+' '+u+'</strong></div>').join("")+'</div><p>Daily energy estimates, not measured requirements. Adjust based on your weight trend and training over time.</p>';
if(goal==="lose"&&!energy.lossAllowed){current=null;copyText="";$n("#nsTargets").replaceChildren();$n("#nsPlan").textContent="A calorie deficit is not advised by this planner for your inputs. Choose maintenance or seek individualized professional guidance.";return;}

if(target.c===0){current=null;copyText="";$n("#nsTargets").replaceChildren();$n("#nsPlan").textContent="These energy and weight inputs are incompatible. Review the targets with a qualified professional.";return}
const excluded=Array.from($n("#nsExclude").selectedOptions||[]).map(o=>o.value);const cuisine=$n("#nsCuisine").value||"mixed";const key=JSON.stringify([budget,target,diet,goal,excluded,prices,cuisine]);const signature=x=>x.basket?x.meals.map(m=>m.name+"|"+m.items.map(([id])=>id).join(",")).join("|"):x.meals.map(m=>m.name).join("|");if(key!==lastKey){previous=menuHistory.slice(0,6);avoid=[];lastKey=key;}else if((alternative||manual)&&current){previous=[signature(current),...previous].slice(0,12);avoid=[...new Set(current.meals.map(m=>m.name).concat(avoid))].slice(0,12);}const out=model.optimize({budget,target,diet,prices,goal,avoid,previous,excluded,cuisine});current=out;if(out?.meals.length){menuHistory=[...new Set([signature(out),...menuHistory])].slice(0,12);}
const metric=(label,v,unit,t)=>'<div class="ns-metric"><small>'+label+'</small><strong>'+v+' '+unit+'</strong>'+(t?'<small>Target '+t+' '+unit+'</small><div class="ns-bar"><i style="width:'+Math.min(100,Math.round(v/t*100))+'%"></i></div>':'')+'</div>';
$n("#nsTargets").innerHTML='<div class="ns-metrics">'+metric("Energy target",target.kcal,"kcal")+metric("Protein target",target.p,"g")+metric("Carbs target",target.c,"g")+metric("Fat target",target.f,"g")+'</div>';
if(!out){copyText="";$n("#nsPlan").innerHTML='<p class="ns-alert">Enter a positive daily budget to see available food options.</p>';return;}
if(!out.meals.length){copyText="";$n("#nsPlan").textContent="No eligible ingredients at these prices. Review exclusions or local prices.";$n("#nsActionStatus").textContent="No eligible food combination.";return false;}const names=out.basket?["Partial food basket"]:["Breakfast","Lunch","Snack","Dinner"],t=out.total;
let warnings=[];if(t.kcal<target.kcal*.9)warnings.push("Energy is below the intended daily intake.");else if(t.kcal>target.kcal*1.1)warnings.push("Energy is above the intended range.");if(t.p<target.p*.9)warnings.push("Protein target not reached.");if(t.f<target.f*.8||t.f>target.f*1.2)warnings.push("Fat is outside the intended range.");if(t.c<target.c*.8||t.c>target.c*1.2)warnings.push("Carbs are outside the intended range.");
copyText="KINETIQ · "+goal+" · daily budget ₹"+budget+(out.partial?" · PARTIAL FOOD COVERAGE — not a complete daily diet":"")+"\n"+out.meals.map((m,i)=>names[i]+": "+m.name+" — "+money(m.total.cost)+"\n"+m.items.map(([id,n])=>portion(n)+" × "+model.foods.find(f=>f.id===id).name+" ("+model.foods.find(f=>f.id===id).portion+")").join("\n")).join("\n\n")+"\nTotal: "+money(t.cost)+" | "+round(t.kcal)+" kcal | P "+round(t.p)+" g | C "+round(t.c)+" g | F "+round(t.f)+" g\nEstimates only. "+warnings.join(" ");
$n("#nsPlan").innerHTML='<div class="ns-metrics">'+metric("Estimated cost",round(t.cost),"₹",budget)+metric("Energy",round(t.kcal),"kcal",target.kcal)+metric("Protein",round(t.p),"g",target.p)+metric("Carbs",round(t.c),"g",target.c)+metric("Fats",round(t.f),"g",target.f)+'</div><p>Budget remaining: '+money(Math.max(0,budget-t.cost))+' · 30-day equivalent: '+money(t.cost*30)+' (same day repeated; vary meals).</p>'+(out.partial?'<p class="ns-alert"><strong>Best available within your budget — partial daily nutrition.</strong> This is a contribution toward your daily food needs, not a sufficient diet to follow alone. Use other available household foods to cover the shortfall.</p>':'')+'<p>Target coverage: '+Math.round(t.kcal/target.kcal*100)+'% energy · '+Math.round(t.p/target.p*100)+'% protein. Remaining: '+round(Math.max(0,target.kcal-t.kcal))+' kcal · '+round(Math.max(0,target.p-t.p))+' g protein · '+round(Math.max(0,target.c-t.c))+' g carbs · '+round(Math.max(0,target.f-t.f))+' g fat.</p>'+(out.basket?'<p>Small portions are estimated ingredient shares; shop pack prices may be higher. '+(out.meals.length?'':'No measurable portion at the entered prices. Check household staples or local prices.')+'</p>':'')+(warnings.length?'<p class="ns-alert">'+warnings.join(" ")+' This is a closest-match estimate, not a complete nutrition prescription.</p>':'<p>Within the selected macro tolerances; micronutrients and medical suitability have not been evaluated.</p>')+out.meals.map((m,i)=>'<article class="ns-meal"><div class="ns-meal-head"><div><span class="ns-tag">'+names[i]+'</span><h3 style="margin-top:8px">'+escape(m.name)+'</h3></div><span class="ns-price">'+money(m.total.cost)+'</span></div><div class="ns-scroll"><table><thead><tr><th>Food & serving multiplier</th><th>kcal</th><th>P g</th><th>C g</th><th>F g</th><th>Cost</th></tr></thead><tbody>'+m.items.map(([id,n])=>{const f=model.foods.find(x=>x.id===id),v=model.calc([[id,n]],prices);return '<tr><td>'+escape(f.name)+'<small>'+portion(n)+' × '+escape(f.portion)+'</small></td><td>'+round(v.kcal)+'</td><td>'+round(v.p)+'</td><td>'+round(v.c)+'</td><td>'+round(v.f)+'</td><td>'+money(v.cost)+'</td></tr>'}).join("")+'</tbody></table></div><p class="ns-totals">'+round(m.total.kcal)+' kcal · '+round(m.total.p)+' g protein · '+round(m.total.c)+' g carbs · '+round(m.total.f)+' g fat</p></article>').join("")+'<p>Portions and costs are estimates. A low-budget food basket is not a recommendation to restrict food intake. Include other household foods, varied fruits and vegetables, and rotate protein sources.</p>';
generation++;
$n("#nsActionStatus").textContent=(out.repeatedMenu?"Other affordable menus are limited. Showing the closest available match.":"Plan "+generation+" ready · "+money(t.cost)+" · "+round(t.kcal)+" kcal · "+round(t.p)+" g protein.")+(out.partial?" Partial nutrition coverage.":"");
$n("#nsCopyFallback").hidden=true;
 $n("#nsResultStatus").textContent=$n("#nsActionStatus").textContent;if(manual)$n("#nsPlan").scrollIntoView?.({behavior:"auto",block:"start"});
return true;
}
function runPlan(alternative=false,manual=false){
 try{if(manual)$n("#nsActionStatus").textContent="Calculating meal options…";return generate({alternative,manual});}catch(err){console.error("Nutrition planner failed",err);current=null;copyText="";$n("#nsActionStatus").textContent="Could not generate the plan. Review inputs and try again.";return false;}
}
$n("#nsGenerate").addEventListener("click",()=>runPlan(false,true));
$n("#nsForm").addEventListener("submit",e=>{e.preventDefault();runPlan(false,true)});
$n("#nsVariety").addEventListener("click",()=>runPlan(true,true));
["#nsAge","#nsHeight","#nsWeight","#nsSex","#nsActivity","#nsBudget","#nsDiet","#nsExclude","#nsCuisine"].forEach(id=>$n(id).addEventListener("change",()=>runPlan()));
$n("#nsSearch").addEventListener("input",renderFoods);$n("#nsGroup").addEventListener("change",renderFoods);$n("#nsSort").addEventListener("change",renderFoods);
$n("#nsFoodRows").addEventListener("change",e=>{const id=e.target.dataset.foodPrice;if(!id)return;const v=Number(e.target.value);if(e.target.value!==""&&Number.isFinite(v)&&v>=0&&v<=5000){prices[id]=v;runPlan();window.kinetiqRefreshDiary?.();}else{e.target.value=prices[id]??model.foods.find(f=>f.id===id).cost;}});
$n("#nsCopy").addEventListener("click",async()=>{
 if(!current||!copyText){$n("#nsActionStatus").textContent="Generate a meal plan first.";return;}
 try{if(!navigator.clipboard?.writeText)throw Error("clipboard unavailable");await navigator.clipboard.writeText(copyText);$n("#nsActionStatus").textContent="Meal plan copied."; $n("#nsResultStatus").textContent="Meal plan copied."; $n("#nsCopy").textContent="Copied ✓";setTimeout(()=>$n("#nsCopy").textContent="Copy plan",1500)}
 catch{$n("#nsCopyFallback").hidden=false;const field=$n("#nsCopyText");field.value=copyText;field.focus();field.select();$n("#nsCopyFallback").scrollIntoView?.({block:"center"});$n("#nsActionStatus").textContent="Clipboard access unavailable. Select and copy the displayed text.";}
});
$n("#nsCoach").addEventListener("click",()=>{
 if(!current||!copyText){$n("#nsActionStatus").textContent="Generate a meal plan first.";return;}
 try{openTrainer();const input=document.querySelector("#coachInput");input.value=("Review this estimated "+state.nutrition+" meal plan within its budget. Suggest affordable substitutes and flag nutrient gaps. Do not invent prices.\n"+copyText).slice(0,1800);input.focus();$n("#nsActionStatus").textContent="Meal plan loaded in AI trainer. Press Send to ask."; $n("#nsResultStatus").textContent=$n("#nsActionStatus").textContent;}
 catch(err){console.error("Trainer panel failed",err);$n("#nsActionStatus").textContent="Trainer panel could not open. Copy the plan and open Personal Trainer manually.";}
});

function setupNutritionTools(){
 let entries=[];
 const meals=["Breakfast","Lunch","Snack","Dinner"];
 const byId=Object.fromEntries(model.foods.map(f=>[f.id,f]));
 const aliases={puttu:"putt",idli:"idly",idiyappam:"idiappam string hopper",pathiri:"pathiri",poori:"puri",dosa:"dosha dosai",porotta:"parotta paratha",rice:"choru choru rice",kanji:"rice gruel",kadala_curry:"kadala",nendran:"ethapazham"};
 const food=$n("#nsDiaryFood"),unit=$n("#nsDiaryUnit"),qty=$n("#nsDiaryQty");
 const changeTab=tab=>{
  root.querySelectorAll("[data-ns-panel]").forEach(p=>p.hidden=p.dataset.nsPanel!==tab);
  root.querySelectorAll("[data-ns-tab]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.nsTab===tab)));
  const goalSwitch=host.querySelector(".nutrition-switch");if(goalSwitch)goalSwitch.hidden=tab!=="planner";
 };
 root.querySelectorAll("[data-ns-tab]").forEach(b=>b.addEventListener("click",()=>changeTab(b.dataset.nsTab)));
 function updateUnits(){
  const f=byId[food.value];unit.innerHTML=f?model.foodUnits(f).map(u=>'<option value="'+u.key+'">'+escape(u.label)+'</option>').join(""):'';
  $n("#nsDiaryPortion").textContent=f?"Reference: "+f.portion+" · "+f.kcal+" kcal per serving.":"No matching food. Try another name.";
  $n("#nsDiaryAdd").disabled=!f;
 }
 function filterFoods(){
  const search=$n("#nsDiarySearch").value.trim().toLowerCase(),old=food.value;
  const list=model.foods.filter(f=>(f.name+" "+(aliases[f.id]||"")).toLowerCase().includes(search)).sort((a,b)=>a.name.localeCompare(b.name));
  food.innerHTML=list.map(f=>'<option value="'+f.id+'">'+escape(f.name)+'</option>').join("");
  if(list.some(f=>f.id===old))food.value=old;else if(list.length)food.value=list[0].id;
  updateUnits();
 }
 const totals=t=>[["Calories",t.kcal,"kcal"],["Protein",t.p,"g"],["Carbs",t.c,"g"],["Fats",t.f,"g"]].map(([l,v,u])=>'<div class="ns-metric"><small>'+l+'</small><strong>'+round(v)+' '+u+'</strong></div>').join("");
 function renderDiary(){
  const t=model.diaryTotals(entries,prices);
  $n("#nsDiaryTotals").innerHTML='<h3>Daily total</h3><div class="ns-metrics">'+totals(t)+'</div><p>Estimated ingredient cost: '+money(t.cost)+' · '+entries.length+' logged items</p>';
  $n("#nsDiaryRows").innerHTML=meals.map(meal=>{
   const rows=entries.map((e,i)=>({...e,i})).filter(e=>e.meal===meal);
   if(!rows.length)return '<article class="ns-meal"><h3>'+meal+'</h3><p>No foods logged yet.</p></article>';
   const subt=model.diaryTotals(rows,prices);
   return '<article class="ns-meal"><div class="ns-meal-head"><h3>'+meal+'</h3><strong>'+round(subt.kcal)+' kcal</strong></div><div class="ns-scroll"><table><thead><tr><th>Food & quantity</th><th>kcal</th><th>Protein g</th><th>Carbs g</th><th>Fat g</th><th></th></tr></thead><tbody>'+rows.map(e=>{
    const f=byId[e.id],v=model.diaryTotals([e],prices),u=model.foodUnits(f).find(x=>x.key===e.unit);
    return '<tr><td>'+escape(f.name)+'<small>'+e.qty+' × '+escape(u.label)+'</small></td><td>'+round(v.kcal)+'</td><td>'+round(v.p)+'</td><td>'+round(v.c)+'</td><td>'+round(v.f)+'</td><td><button type="button" class="ns-diary-remove" data-ns-remove="'+e.i+'" aria-label="Remove '+escape(f.name)+'">Remove</button></td></tr>';
   }).join("")+'</tbody></table></div><p>'+round(subt.p)+' g protein · '+round(subt.c)+' g carbs · '+round(subt.f)+' g fat</p></article>';
  }).join("");
 }
 $n("#nsDiarySearch").addEventListener("input",filterFoods);food.addEventListener("change",updateUnits);
 $n("#nsDiaryAdd").addEventListener("click",()=>{
  const f=byId[food.value],n=Number(qty.value),u=unit.value;
  if(!f||!Number.isFinite(n)||n<=0||n>10000||!model.foodUnits(f).some(x=>x.key===u)){$n("#nsDiaryStatus").textContent="Choose a food and enter a valid quantity.";return}
  if(entries.length>=200){$n("#nsDiaryStatus").textContent="Food log limit reached.";return}
  entries.push({id:f.id,unit:u,qty:n,meal:$n("#nsDiaryMeal").value});
  renderDiary();$n("#nsDiaryStatus").textContent=f.name+" added to "+$n("#nsDiaryMeal").value+".";
 });
 $n("#nsDiaryRows").addEventListener("click",e=>{const b=e.target.closest("[data-ns-remove]");if(!b)return;const i=Number(b.dataset.nsRemove);if(Number.isInteger(i)&&i>=0&&i<entries.length){entries.splice(i,1);renderDiary();$n("#nsDiaryStatus").textContent="Food removed."}});
 $n("#nsDiaryClear").addEventListener("click",()=>{if(entries.length&&!window.confirm("Clear today's food log?"))return;entries=[];renderDiary();$n("#nsDiaryStatus").textContent="Food log cleared."});
 window.kinetiqRefreshDiary=renderDiary;filterFoods();renderDiary();changeTab("planner");
}
host.querySelectorAll(".nutrition-goal").forEach(b=>b.addEventListener("click",()=>{state.nutrition=b.dataset.nutrition;runPlan()}));renderFoods();setupNutritionTools();runPlan();
}
try{mountNutritionStudio()}catch(e){console.error('Nutrition studio initialization failed',e)}
