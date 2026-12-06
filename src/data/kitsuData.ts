export type CommandCategory =
  | 'Moderation'
  | 'Anti-Nuke'
  | 'AutoMod'
  | 'Utility'
  | 'Configuration';

export interface BotCommand {
  name: string;
  slashAlias?: string;
  usage: string;
  description: string;
  category: CommandCategory;
  permission: string;
}

export interface FeatureItem {
  title: string;
  summary: string;
}

export interface ModPreviewScenario {
  id: string;
  label: string;
  channel: string;
  moderator: string;
  command: string;
  timestamp: string;
  caseNumber: string;
  actionTitle: string;
  target: string;
  detail: string;
  reason: string;
  attachmentNote?: string;
  logChannel: string;
}

export interface AutoModScenario {
  id: string;
  label: string;
  channel: string;
  ruleName: string;
  author: string;
  authorHandle: string;
  timestamp: string;
  flaggedMessage: string;
  actionTaken: string;
  explanation: string;
}

export const KITSU_INVITE_URL =
  'https://discord.com/oauth2/authorize?client_id=1579049542152617995&permissions=8&integration_type=0&scope=bot+applications.commands';

export const KITSU_SUPPORT_URL = 'https://discord.gg/kitsu';

export const MODERATION_FEATURES: FeatureItem[] = [
  {
    title: 'Ban and Unban',
    summary: 'Remove disruptive accounts permanently or by ID, and lift bans cleanly with logged reasons.',
  },
  {
    title: 'Kick and Timeout',
    summary: 'Eject rule-breakers or mute members temporarily with native Discord timeouts.',
  },
  {
    title: 'Warnings with Proof Images',
    summary: 'Issue tracked warnings that store attached evidence screenshots alongside each case record.',
  },
  {
    title: 'Purge and Snipe',
    summary: 'Clear recent messages in bulk or inspect recently deleted messages when moderating fast chats.',
  },
  {
    title: 'Lockdown and Anti-Raid',
    summary: 'Restrict channel posting immediately during raids and coordinate rapid server containment.',
  },
  {
    title: 'Slowmode',
    summary: 'Pace busy discussions by configuring per-channel message cooldowns.',
  },
  {
    title: 'Tickets',
    summary: 'Provide members with structured private support threads handled cleanly inside Discord.',
  },
  {
    title: 'Moderation Logging',
    summary: 'Deliver clean Components V2 audit records for every moderation and security action.',
  },
];

export const ANTINUKE_FEATURES: FeatureItem[] = [
  {
    title: 'Channel Protection',
    summary: 'Detects and stops rapid channel deletions, mass creation, or unauthorized channel edits.',
  },
  {
    title: 'Role Protection',
    summary: 'Guards against sudden role wipes, renaming bursts, and rogue role generation.',
  },
  {
    title: 'Webhook Protection',
    summary: 'Blocks unauthorized webhook creation and deletion used to hijack or spam channels.',
  },
  {
    title: 'Bot Protection',
    summary: 'Prevents unapproved bots from being added by non-whitelisted administrators.',
  },
  {
    title: 'Ban and Kick Protection',
    summary: 'Halts mass member removals by stripping privileges when thresholds are breached.',
  },
  {
    title: 'Permission Guard',
    summary: 'Monitors critical permission escalations across roles and member overrides in real time.',
  },
  {
    title: 'Anti-Raid & Server Guard',
    summary: 'Protects core server settings and defends against coordinated join or spam waves.',
  },
  {
    title: 'Custom Whitelist',
    summary: 'Designate trusted owners and senior administrators exempt from automated intervention.',
  },
];

export const AUTOMOD_FEATURES: FeatureItem[] = [
  {
    title: 'Anti-Spam',
    summary: 'Catches rapid message bursts before they flood active community channels.',
  },
  {
    title: 'Anti-Link',
    summary: 'Restricts unapproved external URLs while allowing curated domain exceptions.',
  },
  {
    title: 'Anti-Invite',
    summary: 'Removes unsolicited Discord server invite links automatically.',
  },
  {
    title: 'Bad Word Detection',
    summary: 'Filters prohibited words and phrases using customizable exact and wildcard lists.',
  },
  {
    title: 'Mention Spam',
    summary: 'Curbs repeated pings across consecutive messages targeting members or roles.',
  },
  {
    title: 'Mass Mention Detection',
    summary: 'Intercepts single messages exceeding your allowed threshold of unique mentions.',
  },
  {
    title: 'Duplicate Message Detection',
    summary: 'Blocks copy-pasted text repeatedly dropped across one or multiple channels.',
  },
  {
    title: 'Caps Detection',
    summary: 'Tones down excessive all-caps messages without interrupting short acronyms.',
  },
  {
    title: 'Custom Rules & Staff Exemptions',
    summary: 'Configure custom rules and set exemption scope cleanly for mods, admins, or none.',
  },
];

export const MOD_PREVIEW_SCENARIOS: ModPreviewScenario[] = [
  {
    id: 'warn',
    label: 'Warn',
    channel: 'general',
    moderator: 'hana.k',
    command: ',warn @kuro_dev Posting unverified download links (with proof image)',
    timestamp: 'Today at 15:04',
    caseNumber: 'Case 413',
    actionTitle: 'Warning Issued',
    target: 'kuro_dev (710293847561029442)',
    detail: 'Active warnings: 2',
    reason: 'Posting unverified download links in #general',
    attachmentNote: 'Proof image attached: evidence_chat_1504.png',
    logChannel: '#mod-logs',
  },
  {
    id: 'ban',
    label: 'Ban',
    channel: 'mod-logs',
    moderator: 'ren.m',
    command: ',ban @drift_91 Coordinated raid links in general',
    timestamp: 'Today at 14:18',
    caseNumber: 'Case 412',
    actionTitle: 'Member Banned',
    target: 'drift_91 (849201938471029384)',
    detail: 'Logged via Components V2',
    reason: 'Coordinated raid links in general',
    logChannel: '#mod-logs',
  },
  {
    id: 'lockdown',
    label: 'Lockdown',
    channel: 'announcements-chat',
    moderator: 'soren',
    command: ',lockdown #general Incoming spam wave under review',
    timestamp: 'Today at 16:42',
    caseNumber: 'Case 414',
    actionTitle: 'Channel Locked',
    target: '#general',
    detail: '@everyone Send Messages suspended',
    reason: 'Incoming spam wave under review',
    logChannel: '#mod-logs',
  },
  {
    id: 'purge',
    label: 'Purge',
    channel: 'off-topic',
    moderator: 'ren.m',
    command: ',purge 45 @promo_alt',
    timestamp: 'Today at 17:11',
    caseNumber: 'Case 415',
    actionTitle: 'Messages Purged',
    target: '45 messages in #off-topic',
    detail: 'Filtered to author promo_alt',
    reason: 'Bulk cleanup by moderator',
    logChannel: '#mod-logs',
  },
];

export const AUTOMOD_SCENARIOS: AutoModScenario[] = [
  {
    id: 'invite',
    label: 'Anti-Invite',
    channel: 'lounge',
    ruleName: 'Anti-Invite',
    author: 'vex_drop',
    authorHandle: '@vex_drop',
    timestamp: 'Today at 18:06',
    flaggedMessage: 'Hey everyone join our giveaway mirror fast -> discord.gg/free-nitro-99',
    actionTaken: 'Message deleted · Member warned',
    explanation: 'Matched unapproved Discord invite pattern in a non-exempt channel.',
  },
  {
    id: 'mentions',
    label: 'Mass Mention',
    channel: 'general',
    ruleName: 'Mass Mention Detection',
    author: 'null_ping',
    authorHandle: '@null_ping',
    timestamp: 'Today at 18:19',
    flaggedMessage: '@alex @mira @devon @hana @soren @toma @kai check your dms right now',
    actionTaken: 'Message deleted · Timeout applied',
    explanation: 'Contained 7 unique user mentions above the server threshold.',
  },
  {
    id: 'spam',
    label: 'Anti-Spam',
    channel: 'community-chat',
    ruleName: 'Anti-Spam & Duplicate Detection',
    author: 'echo_bot7',
    authorHandle: '@echo_bot7',
    timestamp: 'Today at 18:31',
    flaggedMessage: 'CHECK MY PROFILE FOR DETAILS (sent 5 times within 4 seconds)',
    actionTaken: '5 messages cleared · Timeout applied',
    explanation: 'Exceeded burst rate limit and matched identical duplicate payloads.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01.',
    title: 'Invite Kitsu',
    description: 'Add Kitsu to your Discord server.',
    detail: 'Grant View Audit Log, Manage Roles, Kick, Ban, and Moderate Members, then place Kitsu’s role above protected staff.',
  },
  {
    number: '02.',
    title: 'Configure Kitsu',
    description: 'Customize your moderation and security settings.',
    detail: 'Use the default , prefix or slash commands to set your log channel, Anti-Nuke, Permission Guard, and AutoMod exemptions.',
  },
  {
    number: '03.',
    title: 'Stay Protected',
    description: 'Let Kitsu help manage and protect your community.',
    detail: 'Destructive activity is intercepted automatically while moderators receive clean Components V2 logs of every action.',
  },
];

export const WHY_KITSU_POINTS = [
  {
    title: 'Comprehensive moderation tools',
    description: 'Bans, timeouts, warnings with proof images, purge, snipe, lockdown, slowmode, and support tickets in one place.',
  },
  {
    title: 'Advanced server protection',
    description: 'Anti-Nuke, Anti-Raid, and Permission Guard protect channels, roles, webhooks, bots, and guild settings.',
  },
  {
    title: 'Automated moderation',
    description: 'Keep discussions readable with responsive filters for spam bursts, invites, links, mass mentions, duplicates, and caps.',
  },
  {
    title: 'Configurable security',
    description: 'Customize your server prefix, logging channels, staff exemption scope, whitelists, and server language.',
  },
  {
    title: 'Dual prefix and slash commands',
    description: 'Run commands quickly with the default , prefix or Discord’s native / slash commands with Components V2 layouts.',
  },
  {
    title: 'Community-focused development',
    description: 'Built on discord.js v14 and PostgreSQL by Kitsu Development™ with localization and thoughtful defaults for real communities.',
  },
];

export const BEYOND_SECURITY_MODULES: FeatureItem[] = [
  {
    title: 'Community & Engagement',
    summary: 'Levels and rank cards, profiles, welcome and farewell cards, giveaways, birthdays, reaction & button roles, confessions, stat counters, bump reminders, family, and VoiceMaster.',
  },
  {
    title: 'Server Analytics & Lookups',
    summary: 'Overview, activity, message, voice, membership, and per-member stats alongside lookups for GitHub, YouTube, Twitch, Reddit, Twitter, Instagram, TikTok, and Pinterest.',
  },
  {
    title: 'Music, Economy & Localization',
    summary: 'Lavalink playback via Poru with queue, filters, playlists, favorites, autoplay, and lyrics—plus economy, stocks, games, reminders, and per-server language selection.',
  },
];

export const COMMAND_CATEGORIES: Array<'All' | CommandCategory> = [
  'All',
  'Moderation',
  'Anti-Nuke',
  'AutoMod',
  'Utility',
  'Configuration',
];

export const BOT_COMMANDS: BotCommand[] = [
  // Moderation
  {
    name: ',ban',
    slashAlias: '/ban',
    usage: ',ban <user> [reason]  ·  /ban',
    description: 'Ban a member or user ID from the server and log the case reason.',
    category: 'Moderation',
    permission: 'Ban Members',
  },
  {
    name: ',unban',
    slashAlias: '/unban',
    usage: ',unban <user_id> [reason]  ·  /unban',
    description: 'Revoke an existing ban by user ID and record the action in logs.',
    category: 'Moderation',
    permission: 'Ban Members',
  },
  {
    name: ',kick',
    slashAlias: '/kick',
    usage: ',kick <user> [reason]  ·  /kick',
    description: 'Remove a member from the server immediately with an audit log entry.',
    category: 'Moderation',
    permission: 'Kick Members',
  },
  {
    name: ',timeout',
    slashAlias: '/timeout',
    usage: ',timeout <user> <duration> [reason]  ·  /timeout',
    description: 'Apply a native Discord timeout to pause messaging and voice activity.',
    category: 'Moderation',
    permission: 'Moderate Members',
  },
  {
    name: ',warn',
    slashAlias: '/warn',
    usage: ',warn <user> <reason> [image]  ·  /warn',
    description: 'Issue a tracked warning to a member with optional attached proof images.',
    category: 'Moderation',
    permission: 'Moderate Members',
  },
  {
    name: ',warnings',
    slashAlias: '/warnings',
    usage: ',warnings <user>  ·  /warnings',
    description: 'Review recorded warnings, reasons, and proof images for a member.',
    category: 'Moderation',
    permission: 'Moderate Members',
  },
  {
    name: ',purge',
    slashAlias: '/purge',
    usage: ',purge <amount> [user]  ·  /purge',
    description: 'Bulk-delete recent messages in a channel, optionally scoped to one user.',
    category: 'Moderation',
    permission: 'Manage Messages',
  },
  {
    name: ',snipe',
    slashAlias: '/snipe',
    usage: ',snipe [channel]  ·  /snipe',
    description: 'Retrieve recently deleted messages in a channel for moderation review.',
    category: 'Moderation',
    permission: 'Moderate Members',
  },
  {
    name: ',lockdown',
    slashAlias: '/lockdown',
    usage: ',lockdown [channel] [reason]  ·  /lockdown',
    description: 'Lock down a channel during raids or active moderation incidents.',
    category: 'Moderation',
    permission: 'Manage Channels',
  },
  {
    name: ',slowmode',
    slashAlias: '/slowmode',
    usage: ',slowmode <duration> [channel]  ·  /slowmode',
    description: 'Adjust per-user message cooldown intervals in a text channel.',
    category: 'Moderation',
    permission: 'Manage Channels',
  },
  {
    name: ',tickets',
    slashAlias: '/tickets',
    usage: ',tickets  ·  /tickets',
    description: 'Manage server support ticket panels and private staff-member threads.',
    category: 'Moderation',
    permission: 'Manage Channels',
  },

  // Anti-Nuke
  {
    name: ',antinuke',
    slashAlias: '/antinuke',
    usage: ',antinuke  ·  /antinuke',
    description: 'Configure Anti-Nuke guards protecting channels, roles, webhooks, bots, bans, and server settings.',
    category: 'Anti-Nuke',
    permission: 'Server Owner',
  },
  {
    name: ',antiraid',
    slashAlias: '/antiraid',
    usage: ',antiraid  ·  /antiraid',
    description: 'Manage automated Anti-Raid protection against sudden join waves and coordinated attacks.',
    category: 'Anti-Nuke',
    permission: 'Administrator',
  },
  {
    name: ',permguard',
    slashAlias: '/permguard',
    usage: ',permguard  ·  /permguard',
    description: 'Enable Permission Guard to detect and revert unauthorized privilege escalations.',
    category: 'Anti-Nuke',
    permission: 'Server Owner',
  },
  {
    name: ',whitelist',
    slashAlias: '/whitelist',
    usage: ',whitelist <add|remove|list> [user]  ·  /whitelist',
    description: 'Manage trusted users exempt from Anti-Nuke and Permission Guard enforcement.',
    category: 'Anti-Nuke',
    permission: 'Server Owner',
  },

  // AutoMod
  {
    name: ',automod',
    slashAlias: '/automod',
    usage: ',automod  ·  /automod',
    description: 'Configure anti-spam, anti-link, anti-invite, bad words, mention spam, duplicates, caps, and custom rules.',
    category: 'AutoMod',
    permission: 'Manage Guild',
  },

  // Utility
  {
    name: ',help',
    slashAlias: '/help',
    usage: ',help [command]  ·  /help',
    description: 'Browse Kitsu’s Components V2 help menu with command details, support server, and website links.',
    category: 'Utility',
    permission: 'Everyone',
  },
  {
    name: ',botinfo',
    slashAlias: '/botinfo',
    usage: ',botinfo  ·  /botinfo',
    description: 'View information about Kitsu, including links to documentation and the support server.',
    category: 'Utility',
    permission: 'Everyone',
  },
  {
    name: ',status',
    slashAlias: '/status',
    usage: ',status',
    description: 'Post a live status panel that automatically refreshes its stats at configured intervals.',
    category: 'Utility',
    permission: 'Everyone',
  },
  {
    name: ',serverinfo',
    slashAlias: '/serverinfo',
    usage: ',serverinfo  ·  /serverinfo',
    description: 'Inspect server overview metrics, verification level, and membership details.',
    category: 'Utility',
    permission: 'Everyone',
  },
  {
    name: ',userinfo',
    slashAlias: '/userinfo',
    usage: ',userinfo [user]  ·  /userinfo',
    description: 'View account creation date, server join date, and member role details.',
    category: 'Utility',
    permission: 'Everyone',
  },
  {
    name: ',ping',
    slashAlias: '/ping',
    usage: ',ping  ·  /ping',
    description: 'Check Kitsu’s gateway responsiveness.',
    category: 'Utility',
    permission: 'Everyone',
  },
  {
    name: ',invite',
    slashAlias: '/invite',
    usage: ',invite  ·  /invite',
    description: 'Get Kitsu’s official Discord invite link.',
    category: 'Utility',
    permission: 'Everyone',
  },

  // Configuration
  {
    name: ',prefix',
    slashAlias: '/prefix',
    usage: ',prefix [new_prefix]  ·  /prefix',
    description: 'View or customize Kitsu’s command prefix for your server (default is ,).',
    category: 'Configuration',
    permission: 'Manage Guild',
  },
  {
    name: ',logging',
    slashAlias: '/logging',
    usage: ',logging  ·  /logging',
    description: 'Assign and manage channels for moderation, security, and server event logs.',
    category: 'Configuration',
    permission: 'Manage Guild',
  },
  {
    name: ',language',
    slashAlias: '/language',
    usage: ',language  ·  /language',
    description: 'Select Kitsu’s localized response language per server.',
    category: 'Configuration',
    permission: 'Manage Guild',
  },
];
