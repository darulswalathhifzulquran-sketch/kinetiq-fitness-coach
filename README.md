# Kinetiq — Personal Fitness Coach

Responsive fitness app prototype built with Vite, plain JavaScript and CSS.

## Included in this prototype

- Dark performance dashboard with original male-only fitness imagery
- 19 starter exercises with search and filters for level, equipment and location
- Exercise form preview using lightweight CSS motion illustrations
- Sets, reps, rest time, target muscle groups and form cues for each exercise
- Goal-based programme switcher: build muscle, lose fat and improve fitness
- Nutrition examples and meal idea selection; personal calorie targets are unset
- Workout timer and training history saved in this browser using localStorage
- Built-in Personal Trainer guide with scripted English and Malayalam quick replies
- Responsive mobile bottom navigation

The plans and meal figures are examples. The trainer guide is not a live human trainer or an AI service. Progress saved on one browser is not synced to other devices.

## Run locally

```bash
npm install
npm run dev
```

If the environment has a network-interface issue, use:

```bash
npx vite --host 127.0.0.1 --port 4173
```

## Next production steps

1. Replace the sample exercise catalog with the complete exercise database.
2. Add real instructional GIF/video assets for every movement.
3. Add accounts, saved plans and synced progress history.
4. Add a nutrition calculator using age, height, weight, activity and goal.
5. Add multilingual UI (English, Malayalam and Arabic) and trainer/admin content management.
