# Krutik Gevariya's portfolio

Live at https://krutik2377.github.io/Portfolio/

React and styled-components, built with Create React App and deployed to GitHub Pages on every push to `main`.

## Worth a look

- `src/components/PipelineHero/CodeRelief.js` draws the hero background in plain WebGL. It typesets the source of `usePipeline.js` into a texture, then a fragment shader casts a ray per pixel onto a tilted sheet and lights the letters from the cursor, with shadows and shallow focus. It only draws when something moves, stops off screen, and shows a still frame for people who prefer reduced motion.
- `src/components/PipelineHero/usePipeline.js` runs the simulated agent pipeline: run it, break a test, approve the change or send it back.
- `src/utils/vocClassifier.js` is the keyword classifier behind the demo, with tests beside it.

## Run it

```
npm install
npm start
npm test
npm run build
```

`npm start` and `npm run build` first copy the pipeline source for the hero, so the text on screen always matches the code.

GitHub activity is read from `public/github-stats.json`. The deploy workflow refreshes it when the `GH_CONTRIBUTIONS_TOKEN` secret is set.
