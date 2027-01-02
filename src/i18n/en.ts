import { platform } from '../lib/platform';
import { navEn } from './nav';
import { zaptideEn } from './zaptide';
import { deskunionEn } from './deskunion';

export const en = {
  zaptidePage: zaptideEn,
  deskunionPage: deskunionEn,
  meta: {
    title: 'LuminusOS: a Linux that just works, everywhere',
    description:
      'LuminusOS is an immutable Linux distribution based on Fedora bootc, with atomic updates, rollback, GNOME and Aurora Shell. Workstation is available for PCs, with other device editions planned.',
  },
  nav: navEn,
  hero: {
    eyebrow: 'Immutable · Atomic · Fedora bootc',
    title: 'One system.',
    titleAccent: 'Every screen.',
    subtitle:
      'LuminusOS downloads system updates in the background and keeps the previous deployment available for rollback. Workstation supports PCs today, with editions for other devices on the roadmap.',
    cta: 'Download',
    ctaCommunity: 'Join the community',
    deviceNote: 'Workstation is available today. The other devices show where we are going.',
    soon: 'Soon',
    available: 'Available now',
    facts: [
      { label: 'Base', value: `Fedora ${platform.fedora} · bootc` },
      { label: 'Desktop', value: `GNOME ${platform.gnome} · Aurora Shell` },
      { label: 'License', value: 'MIT · LGPL' },
    ],
  },
  pillars: {
    title: 'Why LuminusOS?',
    subtitle: 'Atomic updates, rollback and sensible defaults reduce routine system maintenance.',
    items: [
      {
        title: 'Image-based system',
        body: 'The core system is read-only and each update is delivered as a complete image. The new deployment is staged separately from the system currently in use.',
      },
      {
        title: 'Bootable rollback',
        body: 'The previous deployment remains available from the boot menu, so you can return to it without reinstalling the system.',
      },
      {
        title: 'Ready out of the box',
        body: 'The Workstation edition combines GNOME, Aurora Shell and automatic configuration with defaults intended for daily use.',
      },
      {
        title: 'Open and community-driven',
        body: 'Development happens publicly on GitHub. Issues, discussions and pull requests are open to the community.',
      },
    ],
  },
  story: {
    eyebrow: 'Our story',
    since: 'Since',
    title: 'Made to welcome people into Linux.',
    body: 'LuminusOS began as a college idea in mid-2020: give people with no previous Linux experience a confident first step. The project brings together a beautiful, native, KISS-focused operating system and helpful software that reduces friction from installation to everyday use, without hiding what makes Linux powerful.',
  },
  how: {
    title: 'How it works',
    subtitle:
      'The base system is delivered as a versioned image instead of being updated package by package.',
    steps: [
      {
        num: '01',
        title: 'The OS is a container image',
        body: 'The system is built and distributed as an OCI image using Fedora bootc. Each release is tested as a complete image.',
      },
      {
        num: '02',
        title: 'Updates are atomic',
        body: 'The next image is downloaded and staged separately, then selected on reboot instead of modifying the running system package by package.',
      },
      {
        num: '03',
        title: 'Rollback is built in',
        body: 'The previous image stays on disk. If an update does not suit you, the boot menu takes you straight back. Your files and apps stay untouched either way.',
      },
      {
        num: '04',
        title: 'Apps live in Flatpak',
        body: 'Applications come from Flathub and remain separate from the base system, so app updates do not modify the operating-system image.',
      },
    ],
    terminalTitle: 'under the hood',
  },
  editions: {
    title: 'Get LuminusOS',
    subtitle:
      'Download the Workstation edition for PCs. Other device editions are listed on the roadmap.',
    roadmapTitle: 'On the roadmap',
    viewAll: 'All releases on SourceForge',
    items: {
      workstation: {
        name: 'Workstation',
        device: 'PCs & notebooks',
        body: 'The PC edition combines GNOME with Aurora Shell for notebooks and desktop computers.',
      },
      education: {
        name: 'Education',
        device: 'Classrooms & labs',
        body: 'A Workstation-derived edition for schools and student devices, with curated educational apps and easy fleet management.',
      },
      play: {
        name: 'Play',
        device: 'Gaming handhelds',
        body: 'A controller-first experience for handhelds like the Steam Deck. Pick up and play.',
      },
      mobile: {
        name: 'Mobile',
        device: 'Phones',
        body: 'The same trustworthy core in your pocket, with a touch-first shell.',
      },
      tablet: {
        name: 'Tablet',
        device: 'Tablets & 2-in-1s',
        body: 'Touch-friendly GNOME for tablets and convertibles, powered by the Mobile stack.',
      },
      cast: {
        name: 'Cast',
        device: 'TVs & living room',
        body: 'A big-screen experience for media and casting on your TV.',
      },
    },
  },
  aurora: {
    eyebrow: 'Made by LuminusOS',
    title: 'Aurora Shell',
    subtitle:
      'A modular GNOME Shell extension that adds the quality-of-life features missing in vanilla GNOME. It ships with LuminusOS Workstation and works on any GNOME distro.',
    cta: 'Explore Aurora Shell',
  },
  download: {
    button: 'Download',
    format: 'Choose format',
    notes: 'Release notes',
    note: 'Downloads are served from SourceForge mirrors worldwide. The button always points to the most recent version.',
  },
  blog: {
    eyebrow: 'From the blog',
    title: 'Latest news from the project',
    subtitle: 'Release notes and development updates from the people building LuminusOS.',
    all: 'All posts',
    minutes: 'min read',
  },
  support: {
    title: 'Like what we are building?',
    subtitle:
      'LuminusOS is maintained by volunteers. Donations through Open Collective help cover project costs and future development.',
    button: 'Support the project',
  },
  community: {
    title: 'Find your place in the community',
    subtitle:
      'Follow the project, ask questions, share what you are building, or help us keep LuminusOS moving forward.',
    items: {
      discord: { label: 'Discord' },
      matrix: { label: 'Matrix' },
      reddit: { label: 'Reddit' },
      mastodon: { label: 'Mastodon' },
      x: { label: 'X' },
      openCollective: { label: 'Open Collective' },
    },
  },
  contributePage: {
    meta: {
      title: 'Get involved with LuminusOS',
      description:
        'Help build LuminusOS by reporting bugs, testing releases, writing code, improving documentation, translating or contributing design work.',
    },
    eyebrow: 'Built in the open',
    title: 'Build LuminusOS with us.',
    subtitle:
      'You do not need to be a programmer. A clear bug report, a tested fix, a better translation or a sharper piece of documentation can move the project forward.',
    browseProjects: 'Browse projects on GitHub',
    talkToUs: 'Talk to us on Matrix',
    waysTitle: 'Choose how you want to help',
    waysSubtitle: 'Start with the work you understand or the part of LuminusOS you already use.',
    ways: [
      {
        title: 'Report a bug',
        body: 'Search the project issues first. If the bug is new, include the version, steps to reproduce it and what you expected to happen.',
      },
      {
        title: 'Test and verify',
        body: 'Try releases on real hardware, reproduce reported bugs and share the exact environment and result. Testing is a contribution.',
      },
      {
        title: 'Write code',
        body: 'Pick one issue or one concrete problem. Read that repository’s guide, build it locally and keep the change focused.',
      },
      {
        title: 'Improve words and design',
        body: 'Fix documentation, translate interfaces, improve accessibility, refine icons or help make a workflow easier to understand.',
      },
    ],
    stepsTitle: 'From idea to contribution',
    stepsSubtitle: 'A short path that works across our projects.',
    steps: [
      {
        title: 'Pick a project',
        body: 'Choose something you use or want to learn. Each repository has its own setup and checks.',
      },
      {
        title: 'Check before building',
        body: 'Search existing issues and pull requests. For a larger change, open an issue or talk to us on Matrix first.',
      },
      {
        title: 'Solve one problem',
        body: 'Keep the patch small enough to explain and review. Describe the problem and the user-visible result.',
      },
      {
        title: 'Test what changed',
        body: 'Run the repository checks and record what you tested. Screenshots help when behavior or appearance changes.',
      },
      {
        title: 'Open the pull request',
        body: 'Explain the change, include the test evidence and respond to review. Review improves the work; reviewers want your patch to land.',
      },
    ],
    projectsTitle: 'Find the right repository',
    projectsSubtitle: 'The project guide contains its development setup, architecture and required checks.',
    projects: {
      images: {
        title: 'LuminusOS Images',
        body: 'System images, editions, package choices and release validation.',
      },
      aurora: {
        title: 'Aurora Shell',
        body: 'GNOME Shell modules, desktop behavior, accessibility and JavaScript.',
      },
      sirius: {
        title: 'Sirius',
        body: 'The installer, storage flows, translations and hardware testing.',
      },
      aetheris: {
        title: 'Aetheris',
        body: 'Kubernetes workflows built with Rust, GTK4 and Libadwaita.',
      },
      deskunion: {
        title: 'DeskUnion',
        body: 'Mouse and keyboard sharing across computers, with a GTK4 and Libadwaita interface.',
      },
      website: {
        title: 'Website and docs',
        body: 'Project pages, release posts, documentation, translations and web accessibility.',
      },
    },
    readGuide: 'Read the contribution guide',
    openRepository: 'Open the repository',
    unsureTitle: 'Not sure where to start?',
    unsureBody:
      'Tell us what you use and what you would like to improve. We can point you to the right repository or a small first task.',
    matrix: 'Join Matrix',
    discord: 'Join Discord',
  },
  footer: {
    tagline: 'A Linux that just works, everywhere.',
    project: 'Project',
    community: 'Community',
    legal: 'LuminusOS is built on Fedora bootc. Fedora is a trademark of Red Hat, Inc. Steam Deck is a trademark of Valve Corporation.',
    rights: 'LuminusOS Community. Code under MIT / LGPL licenses on GitHub.',
  },
  auroraPage: {
    meta: {
      title: 'Aurora Shell: quality-of-life modules for GNOME',
      description:
        'Aurora Shell is a modular GNOME Shell extension: dock, frosted glass, per-app volume mixer, tray icons, clipboard history, calendar reminders and more. Each module is independent, so you enable only what you want.',
    },
    eyebrow: `A LuminusOS project · GNOME ${platform.gnome}`,
    title: 'GNOME, extended.',
    subtitle:
      'Aurora Shell adds optional modules to GNOME Shell, including a dock, frosted glass, tray icons, clipboard history and per-application volume controls.',
    install: 'Install from GNOME Extensions',
    source: 'Source on GitHub',
    version: 'Latest version',
    philosophyTitle: 'Designed for upstream',
    philosophy:
      'Aurora modules are developed independently while they mature. Features that fit GNOME Shell may later be proposed upstream.',
    spotlightTitle: 'In the spotlight',
    spotlightSubtitle: 'Short recordings of Aurora Shell 51 running on GNOME Shell.',
    spotlights: [
      {
        tag: 'Dock',
        title: 'Adaptive dock',
        body: 'A dock on every monitor that can hide around windows, reveal from the screen edge or remain fixed, with live window previews, Trash and removable drives.',
        video: 'dock',
        alt: 'The pointer drags a window by its title bar. The dock slides out of view as the window moves down and returns as the window moves back up.',
      },
      {
        tag: 'Clipboard History',
        title: 'Searchable clipboard history',
        body: 'Search copied text and images, pin entries and navigate from the keyboard. Clipboard history remains on the local machine.',
        video: 'clipboard',
        alt: 'The clipboard history panel opens with four copied entries. Typing “design” narrows the list to the two matching entries.',
      },
      {
        tag: 'Volume Mixer',
        title: 'Every app at its own volume',
        body: 'Per-application sliders right inside Quick Settings. Turn the game down without touching the music, and jump to Sound Settings when you need more.',
        video: 'mixer',
        alt: 'Quick Settings opens the Volume Mixer, and the sliders for two applications are dragged to different levels.',
      },
      {
        tag: 'Calendar Reminders',
        title: 'Your next event beside the clock',
        body: 'Upcoming events from your calendars appear next to the clock, with reminder notifications you can snooze or use to open the calendar.',
        video: 'calendar',
        alt: 'An upcoming event slides in beside the clock. Hovering over its reminder expands the notification to show Open Calendar and Snooze.',
      },
      {
        tag: 'Tray Icons',
        title: 'Tray and background app icons',
        body: 'Display SNI tray icons and GNOME background apps in the panel while deduplicating repeated entries.',
        video: 'tray',
        alt: 'The pointer clicks the arrow to expand, collapse and reopen the tray, then hovers over an app icon to reveal its name.',
      },
    ],
    watchDemo: 'Watch demo',
    modulesTitle: 'Explore the modules',
    modulesSubtitle: 'Choose what to add to your GNOME desktop. The categories follow the pages of Aurora Shell preferences, where you turn each module on or off.',
    moduleIndex: 'Module categories',
    moduleGroups: [
      {
        id: 'dock',
        icon: 'dock' as const,
        name: 'Dock',
        modules: [
          { name: 'Dock', body: 'Replaces the stock dash with a dock at the bottom or on either side, on every monitor with a free edge. It can hide when a window overlaps it, stay visible and keep windows clear of it, or remain in the overview, with live window previews, Trash and removable drives.', demo: 'dock' },
        ],
      },
      {
        id: 'top-bar',
        icon: 'panel' as const,
        name: 'Top Bar',
        modules: [
          { name: 'Aurora Menu', body: 'A panel menu with recent items, folders, Settings, Software, Extensions and your own commands. Choose its icon and hide the Activities button.' },
          { name: 'Tray Icons', body: 'Shows SNI tray icons and GNOME background apps, removes duplicates and recolors monochrome icons to match the panel.', demo: 'tray' },
          { name: 'Weather Clock', body: 'Current GNOME Weather conditions before or after the panel clock.' },
          { name: 'Calendar Reminders', body: 'Upcoming events and reminders beside the clock, with notifications you can snooze and a configurable lookahead.', demo: 'calendar' },
          { name: 'Lock Key Indicators', body: 'Caps Lock and Num Lock indicators in the top bar.' },
          { name: 'Low Battery Percentage', body: 'Shows the battery percentage in the top bar while the charge is below 30%.' },
        ],
      },
      {
        id: 'quick-settings',
        icon: 'sliders' as const,
        name: 'Quick Settings',
        modules: [
          { name: 'Volume Mixer', body: 'Per-application volume sliders right in Quick Settings, with fast access to Sound Settings.', demo: 'mixer' },
          { name: 'External Display Brightness', body: 'One brightness slider for the built-in screen and external monitors over DDC/CI, with per-monitor calibration. Requires ddcutil-service.' },
          { name: 'Bluetooth Menu', body: 'Battery levels and animated icons in the Bluetooth menu of Quick Settings.' },
          { name: 'Power Menu Avatar', body: "Shows the current user's avatar and name in the power menu." },
          { name: 'Vela VPN Quick Settings', body: 'Routes VPN activation in Quick Settings through Vela, with an optional GNOME Shell fallback.' },
        ],
      },
      {
        id: 'appearance',
        icon: 'theme' as const,
        name: 'Appearance',
        modules: [
          { name: 'Frosted Glass', body: 'Blurs what is behind the top bar, the dock, menus, notifications and on-screen displays. Pick Frosty, Glassy or your own thickness and opacity, and choose which parts use it.' },
          { name: 'Theme Changer', body: 'Makes the whole Shell light when the Dark Style toggle turns dark style off, instead of only the applications.' },
          { name: 'Auto Theme Switcher', body: 'Switches between the light and dark styles at the times you set.' },
          { name: 'Icon Weave', body: 'Fixes missing app icons by matching untracked windows to their apps, in memory.' },
        ],
      },
      {
        id: 'behavior',
        icon: 'pointer' as const,
        name: 'Behavior',
        modules: [
          { name: 'Skip Overview on Login', body: 'Goes straight to the desktop when GNOME Shell starts.' },
          { name: 'PiP On Top', body: 'Keeps Picture-in-Picture windows above the others on every workspace.' },
          { name: 'Focus Launched Windows', body: 'Focuses newly launched windows instead of showing “is ready” notifications.' },
          { name: 'Wiggle Cursor', body: 'Shake the mouse to enlarge the pointer when you lose track of it.' },
          { name: 'XWayland Indicator', body: 'Adds an X11 badge to XWayland apps in the Alt+Tab switcher.' },
          { name: 'App Search Tooltip', body: 'Shows app names on hover in the overview search results.' },
        ],
      },
      {
        id: 'screenshots',
        icon: 'camera' as const,
        name: 'Screenshots',
        modules: [
          { name: 'Capture Tools', body: "Adds annotation tools to GNOME's screenshot interface, plus optional local OCR with Tesseract to copy recognized text or search it on the web." },
        ],
      },
      {
        id: 'clipboard',
        icon: 'clipboard' as const,
        name: 'Clipboard',
        modules: [
          { name: 'Clipboard History', body: 'Searchable history of copied text and images, with pinning, keyboard navigation and a shortcut you assign. It can remember items between sessions, paste automatically and preview copied links once you turn that on.', demo: 'clipboard' },
        ],
      },
      {
        id: 'privacy',
        icon: 'shield' as const,
        name: 'Privacy',
        modules: [
          { name: 'Privacy', body: 'While you share your screen, turns on Do Not Disturb and hides the panel content, leaving only the sharing indicator.' },
        ],
      },
    ],
    designTitle: 'Implementation',
    design: [
      {
        title: 'Independent modules',
        body: 'Each feature has its own enable and disable lifecycle and can be turned off independently.',
      },
      {
        title: 'TypeScript, tested',
        body: 'Written in TypeScript with unit tests for the logic and integration tests against a real headless GNOME Shell.',
      },
      {
        title: 'Privacy-first',
        body: 'Module data stays on the local machine. Link previews, the only feature that visits copied links, are off until you turn them on.',
      },
    ],
    backHome: 'About LuminusOS',
  },
  aetherisPage: {
    meta: {
      title: 'Aetheris: a native Kubernetes desktop client',
      description:
        'Aetheris is a Kubernetes desktop client built with Rust, GTK4 and Libadwaita. Browse resources, edit YAML, stream logs and open pod terminals.',
    },
    eyebrow: 'A LuminusOS project · Kubernetes · Desktop',
    title: 'Kubernetes on the desktop.',
    subtitle:
      'Connect with your kubeconfig, organize clusters by project, inspect resources, edit YAML and work with large resource lists from a native desktop application.',
    downloadGeneric: 'Download Aetheris',
    downloadLinux: 'Download for Linux',
    flatpakInstall: {
      title: 'Install on Linux with updates',
      body: 'Add the Luminus Flatpak remote once and Aetheris updates with the rest of your applications. The remote is signed, so Flatpak checks every update.',
      refLabel: 'Open the .flatpakref file',
      remoteCommand: 'flatpak remote-add --if-not-exists luminus https://flatpak.luminusos.org/stable/luminus-stable.flatpakrepo',
      installCommand: 'flatpak install luminus org.luminusos.Aetheris',
      bundleNote: 'Prefer a single file? The Flatpak bundle and AppImage stay available under All releases.',
    },
    downloadMac: 'Download for macOS',
    downloadWindows: 'Download for Windows',
    allDownloads: 'All releases',
    status: 'Latest release',
    meaningTitle: 'Why “Aetheris”?',
    meaning:
      'From Aether, the highest and brightest layer of the sky in classical mythology. That is the idea behind Aetheris: a clear, quiet place above the noise where your clusters stay readable and under control.',
    featuresTitle: 'Kubernetes desktop tools',
    featuresSubtitle: 'Tools for browsing, inspecting and operating clusters from one application.',
    features: [
      { name: 'Projects and clusters', body: 'Organize any number of clusters into projects and switch between them instantly.' },
      { name: 'Resource browser', body: 'Navigate workloads, networking, storage and config across all namespaces with live status.' },
      { name: 'Large resource lists', body: 'Loads resource lists with up to 10k pods without blocking the interface.' },
      { name: 'YAML editor', body: 'Inspect and edit any object as YAML with syntax highlighting, then apply it back to the cluster.' },
      { name: 'Live logs', body: 'Stream pod logs in real time, with follow mode and full ANSI color support.' },
      { name: 'Pod terminals', body: 'Open an interactive terminal inside a container from the application.' },
      { name: 'Operations', body: 'Scale, delete, cordon, drain and port-forward resources from the interface.' },
      { name: 'Kubeconfig first', body: 'Reads your existing ~/.kube/config, and can import and create entries without touching your workflow.' },
      { name: 'Events and metrics', body: 'Cluster events and resource metrics beside the objects they belong to.' },
    ],
    screenshotsTitle: 'Cluster workflows',
    screenshotsSubtitle: 'Browse, inspect, edit and operate cluster resources from the same interface.',
    screenshots: [
      {
        tag: 'Overview',
        title: 'Project and cluster overview',
        body: 'Organize clusters into projects and view workloads, nodes and health without deploying a separate dashboard.',
        file: 'overview.png',
      },
      {
        tag: 'Resources',
        title: 'Resource browser',
        body: 'Browse workloads, networking, storage and config across all namespaces. The resource table stays responsive with huge lists, including 10k pods, while details, events and metrics stay one click away.',
        file: 'resources.png',
      },
      {
        tag: 'YAML',
        title: 'YAML editor',
        body: 'Open objects as YAML with syntax highlighting, edit them and apply the result to the cluster.',
        file: 'yaml.png',
      },
      {
        tag: 'Terminal',
        title: 'A shell inside the container',
        body: 'Open a VTE-based interactive terminal in the selected pod and work inside its container.',
        file: 'terminal.png',
      },
    ],
    designTitle: 'Native architecture',
    design: [
      {
        title: 'Desktop toolkit',
        body: 'Built with Rust, GTK4, Libadwaita and Relm4 for Linux, Windows and macOS.',
      },
      {
        title: 'Rust and kube-rs',
        body: 'Uses kube-rs for Kubernetes API access and resource operations.',
      },
      {
        title: 'Direct cluster access',
        body: 'Aetheris uses your kubeconfig to connect directly to clusters, without accounts or telemetry.',
      },
    ],
    backHome: 'About LuminusOS',
  },
};
