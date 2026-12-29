/**
 * Featured Video Projects, shown on /projects/video-editing/ in this order.
 *
 * Videos stay on YouTube and Instagram: the page only links to them and opens their official players.
 *   url       the video's normal address. Platform, player and YouTube artwork follow from it.
 *   title     the title on YouTube. Instagram reels have none, so use the opening line of the caption.
 *   channel   the account that published it.
 *   duration  optional, as "m:ss".
 *   embed     false when the owner or platform blocks embedding: the card then opens the original.
 *   cover     9:16 picture for an Instagram reel ("assets/videos/name.webp"): the reel's own cover, saved
 *             here because Instagram's picture links expire. Without one the card shows no picture.
 *   artwork   optional YouTube artwork name, for a video without the usual one.
 */
export const featuredVideos = [
  {
    url: 'https://www.youtube.com/watch?v=ONniYrOgSHg',
    title: 'The Truth Behind the 2008 Financial Crisis | Lehman Brothers Collapse Explained | Full Story',
    channel: 'Bharat Capital Club',
    duration: '3:57',
    artwork: 'sddefault',
  },
  {
    url: 'https://www.youtube.com/watch?v=YCy9EsJEpKY',
    title: 'N8N Tutorial: Build Your First Workflow in 10 Minutes | Episode 2',
    channel: 'FutureStack',
    duration: '5:46',
  },
  {
    url: 'https://www.youtube.com/shorts/AXYyip0VQeo',
    title: 'RBI Policy Tomorrow: Sensex 1000 Points Upar Ya Neeche? Full Market Setup!',
    channel: 'Bharat Capital Club',
    duration: '1:06',
  },
  {
    url: 'https://www.youtube.com/shorts/nQKCIfk2kk0',
    title: 'Reports on Schedule, Zero Effort #automation #workflow #shorts',
    channel: 'FutureStack',
    duration: '1:05',
  },
  {
    url: 'https://www.instagram.com/reel/DeYkO8rptk_/',
    cover: 'assets/videos/reel-DeYkO8rptk_.webp',
    title: 'Devi ko khush rkho nhi to devi k 9 roop niklege sab sath main!',
    channel: '@solariotechglobal',
    duration: '0:31',
  },
  {
    url: 'https://www.instagram.com/reel/DeTVllpx62p/',
    cover: 'assets/videos/reel-DeTVllpx62p.webp',
    title: 'Swagat nhi krogy hmaara?',
    channel: '@solariotechglobal',
    embed: false,
  },
  {
    url: 'https://www.instagram.com/reel/Dd8cGESJy60/',
    cover: 'assets/videos/reel-Dd8cGESJy60.webp',
    title: 'Sorry baapu Happy Birthday baapu!',
    channel: '@solariotechglobal',
    duration: '0:10',
  },
  {
    url: 'https://www.instagram.com/reel/DeDs0XLphFf/',
    cover: 'assets/videos/reel-DeDs0XLphFf.webp',
    title: 'I used to waste 3 hours every single day manually replying to comments just to keep up.',
    channel: '@solariotechglobal',
    duration: '0:37',
  },
  {
    url: 'https://www.instagram.com/reel/Dd8-RY8hajX/',
    cover: 'assets/videos/reel-Dd8-RY8hajX.webp',
    title: '🚨 STOP ENTERING REVERSALS TOO EARLY.',
    channel: '@bccofficial26',
    duration: '1:31',
  },
  {
    url: 'https://www.instagram.com/reel/DbGCdBOhmhl/',
    cover: 'assets/videos/reel-DbGCdBOhmhl.webp',
    title: 'Top5Movies Every Forex Trader Must Watch',
    channel: '@bccofficial26',
    duration: '0:53',
  },
];

/** The channels and profiles the videos above were published on, confirmed from the videos themselves. */
export const workProfiles = [
  { platform: 'YouTube', type: 'YouTube channel', name: 'Bharat Capital Club', url: 'https://www.youtube.com/@BharatCapitalClub' },
  { platform: 'YouTube', type: 'YouTube channel', name: 'FutureStack', url: 'https://www.youtube.com/@futurestackacademy' },
  { platform: 'Instagram', type: 'Instagram profile', name: 'Solario Tech', url: 'https://www.instagram.com/solariotechglobal/' },
  { platform: 'Instagram', type: 'Instagram profile', name: 'Bharat Capital Club Official', url: 'https://www.instagram.com/bccofficial26/' },
];

/** Platform, id, shape, player and artwork of a video address. Stops the build on any other address. */
export function parseVideoUrl(address) {
  const url = new URL(address);
  const host = url.hostname.replace(/^(?:www|m)\./, '');
  const [first, second] = url.pathname.split('/').filter(Boolean);
  if (url.protocol === 'https:' && ['youtube.com', 'youtu.be'].includes(host)) {
    const short = first === 'shorts';
    const id = host === 'youtu.be' ? first : short ? second : first === 'watch' ? url.searchParams.get('v') : '';
    if (/^[\w-]{11}$/.test(id ?? '')) {
      return {
        id,
        platform: 'YouTube',
        kind: short ? 'shorts' : 'youtube',
        vertical: short,
        player: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`,
      };
    }
  }
  if (url.protocol === 'https:' && host === 'instagram.com' && ['reel', 'reels', 'p'].includes(first) && /^[\w-]{8,}$/.test(second ?? '')) {
    return {
      id: second,
      platform: 'Instagram',
      kind: 'instagram',
      vertical: true,
      player: `https://www.instagram.com/reel/${second}/embed/`,
    };
  }
  throw new Error(`Not a YouTube or Instagram video address: ${address}`);
}

/** The list as the page needs it. The same video twice stops the build, however its address is written. */
export function prepareVideos(list) {
  const seen = new Set();
  return list.map((video) => {
    const source = parseVideoUrl(video.url);
    if (!video.title || !video.channel) throw new Error(`Title or channel missing: ${video.url}`);
    if (seen.has(source.id)) throw new Error(`Duplicate video: ${video.url}`);
    seen.add(source.id);
    // Original artwork from YouTube: a Short's own 9:16 picture, or the 16:9 one.
    const artwork = video.artwork ?? (source.vertical ? 'oardefault' : 'maxresdefault');
    const cover = source.platform === 'YouTube'
      ? `https://i.ytimg.com/vi_webp/${source.id}/${artwork}.webp`
      : video.cover ? `../../${video.cover}` : '';
    return { ...video, ...source, cover, embed: video.embed !== false };
  });
}
