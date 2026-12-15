(() => {
  const loader = () => import('./interactions/legacy-entry.mjs')
    .then(({ mountLegacyFeature }) => mountLegacyFeature('resume'));
  window.portfolioLegacyReady = (window.portfolioLegacyReady || Promise.resolve())
    .then(loader)
    .catch((error) => console.error('Portfolio feature initialization failed:', error));
})();
