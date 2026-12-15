import { renderCaseStudy } from '../projects/case-study-render.mjs';
import { mountAssistant } from './assistant.mjs';
import { mountCaseStudy } from './case-study.mjs';
import { mountFaq } from './faq.mjs';
import { mountHome } from './home.mjs';
import { mountPwa } from './pwa.mjs';
import { mountResume } from './resume.mjs';
import { mountRobotStage } from './robot.mjs';
import { createInteractionScope } from './scope.mjs';

const mounts = {
  assistant: mountAssistant,
  'case-study': mountCaseStudy,
  faq: mountFaq,
  home: mountHome,
  pwa: mountPwa,
  resume: mountResume,
  robot: mountRobotStage,
};
const active = new Map();

export function mountLegacyFeature(feature) {
  if (active.has(feature)) return;
  if (feature === 'case-study') {
    const root = document.querySelector('[data-case-study]');
    const project = window.PORTFOLIO_CASE_STUDIES?.[root?.dataset.caseStudy];
    if (!root || !project) return;
    if (!root.hasAttribute('data-static-case-study')) root.innerHTML = renderCaseStudy(project);
  }
  const scope = createInteractionScope();
  try {
    mounts[feature](scope);
    active.set(feature, scope);
  } catch (error) {
    scope.dispose();
    throw error;
  }
}

window.addEventListener('pagehide', (event) => {
  if (event.persisted) return;
  for (const scope of active.values()) scope.dispose();
  active.clear();
});
