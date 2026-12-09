/**
 * Service catalogue.
 *
 * The module list from the design baseline, with a demonstration status and
 * health for each. Real health would come from the Service Integration Layer;
 * here it is illustrative and the interface says so.
 */

export const HEALTH_LABELS = {
  ok: 'Operational',
  degraded: 'Degraded',
  offline: 'Unavailable',
}

export const SERVICE_STATUS_LABELS = {
  enabled: 'Enabled',
  disabled: 'Disabled',
}

export const SERVICES = [
  {
    id: 'musicbrainz',
    name: 'MusicBrainz',
    category: 'Music',
    description: 'Music search and release metadata for the music module.',
    status: 'enabled',
    health: 'ok',
  },
  {
    id: 'azuracast',
    name: 'AzuraCast',
    category: 'Radio',
    description: 'Radio station hosting and streaming for local stations.',
    status: 'enabled',
    health: 'ok',
  },
  {
    id: 'tv-streaming',
    name: 'TV Streaming App',
    category: 'Television',
    description: 'Television channel listings and streaming entry point.',
    status: 'enabled',
    health: 'degraded',
  },
  {
    id: 'freshrss',
    name: 'FreshRSS',
    category: 'News',
    description: 'Curated news feeds, stored locally for offline reading.',
    status: 'enabled',
    health: 'ok',
  },
  {
    id: 'stepbible',
    name: 'StepBible',
    category: 'Faith',
    description: 'Bible study texts and reference material.',
    status: 'enabled',
    health: 'ok',
  },
  {
    id: 'today-in-history',
    name: 'Today-In-History',
    category: 'Reference',
    description: 'Daily historical notes for the Discover module.',
    status: 'enabled',
    health: 'ok',
  },
  {
    id: 'daily-bread',
    name: 'Daily Bread',
    category: 'Faith',
    description: 'Christian daily reading, stored for offline access.',
    status: 'enabled',
    health: 'ok',
  },
  {
    id: 'archives',
    name: 'Archives',
    category: 'Reference',
    description: 'Offline copies of government and community websites.',
    status: 'enabled',
    health: 'ok',
  },

  // Additional service modules from expected deployment
  {
    id: 'skillup',
    name: 'SkillUp',
    category: 'Skills',
    description: 'DIY tips, gardening, home improvement, cooking, and crafts. Public contribution welcome.',
    status: 'enabled',
    health: 'ok',
  },
  {
    id: 'kidspace',
    name: 'KidSpace',
    category: 'Children',
    description: 'Storybooks, arts & crafts, TV shows, radio stories, games, and fun activities for kids.',
    status: 'enabled',
    health: 'ok',
  },
  {
    id: 'sports',
    name: 'Sports',
    category: 'Sports',
    description: 'Local, Pacific and international sports news including Rugby, Soccer, and more.',
    status: 'enabled',
    health: 'ok',
  },
  {
    id: 'noticeboard',
    name: 'Noticeboard',
    category: 'Community',
    description: 'District-based notices, government updates, and MP/Governor announcements.',
    status: 'enabled',
    health: 'ok',
  },
  {
    id: 'govt',
    name: 'Government',
    category: 'Government',
    description: 'Governor\'s Page, government departments, news, and events.',
    status: 'enabled',
    health: 'ok',
  },
  {
    id: 'motivate',
    name: 'Motivate',
    category: 'Inspiration',
    description: 'Daily motivation blogs and vlogs.',
    status: 'enabled',
    health: 'ok',
  },
  {
    id: 'migle',
    name: 'Migle',
    category: 'Search',
    description: 'Search engine to navigate and find information across content and workspaces.',
    status: 'enabled',
    health: 'ok',
  },
  {
    id: 'value-added',
    name: 'Value Added Services',
    category: 'Development',
    description: 'Still in development stage. Additional IGIFY platform features.',
    status: 'disabled',
    health: 'offline',
  },
]

export function findService(id) {
  return SERVICES.find((service) => service.id === id) || null
}
