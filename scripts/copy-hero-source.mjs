// The hero background is typeset from the code that runs the pipeline.
// Copying it before every start and build keeps the two in step.
import { copyFileSync } from 'node:fs';

copyFileSync('src/components/PipelineHero/usePipeline.js', 'src/data/pipelineSource.txt');
