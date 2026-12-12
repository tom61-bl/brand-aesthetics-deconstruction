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
  initDiyBuilder,
  initActionArchive
} from './labs.js';

function boot() {
  initBlindLab();
  initMaterialThemes();
  initMotionLab();
  initAtlasFilter();
  initParameterMixer();
  initMorphLab();
  initDiyBuilder();
  initActionArchive();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
