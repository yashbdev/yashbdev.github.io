/**
 * Tells the category page that the visitor came from the archive (so "Back to archive" can
 * simply go back). The flag lives in memory for the one client-side page change; the category
 * page then stores it on its own history entry, where it survives a visit to a case study.
 */
let fromArchive = false;

export function markArrival() {
  fromArchive = true;
}

export function claimArrival() {
  if (fromArchive) window.history.replaceState({ ...window.history.state, caFromArchive: true }, "");
  fromArchive = false;
}
