import { mountAssistant } from './assistant.mjs';
import { mountCaseStudy } from './case-study.mjs';
import { mountFaq } from './faq.mjs';
import { mountHome } from './home.mjs';
import { mountPwa } from './pwa.mjs';
import { mountResume } from './resume.mjs';
import { mountRobotStage } from './robot.mjs';
import { createInteractionScope } from './scope.mjs';

/** @param {'home' | 'case-study'} page */
export function mountPortfolioInteractions(page) {
  const scope = createInteractionScope();
  const features = page === 'home'
    ? [mountPwa, mountHome, mountResume, mountFaq, mountAssistant, mountRobotStage]
    : [mountPwa, mountCaseStudy];

  try {
    features.forEach((mount) => mount(scope));
  } catch (error) {
    scope.dispose();
    throw error;
  }

  return scope.dispose;
}
