/**
 * Entry Point: Issue 04 · Brand Aesthetics Deconstruction
 */

import { initBlindLab } from './blind-quiz.js';
import {
  initMaterialThemes,
  initMotionLab,
  initAtlasFilter,
  initParameterMixer,
  initMorphLab,
  initDiyBuilder
} from './labs.js';

function boot() {
  initBlindLab();
  initMaterialThemes();
  initMotionLab();
  initAtlasFilter();
  initParameterMixer();
  initMorphLab();
  initDiyBuilder();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
