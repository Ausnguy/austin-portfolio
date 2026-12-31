// Projects Data
// To add a new project: Copy an object below, update all fields, and it will automatically appear on the site.

export const projects = [
  {
    id: 40,
    slug: 'project-talon',
    role: 'Built the AI models, hazard records and LiDAR prototype, and made the launch film. Team of 4',
    tldr: [
      'Hurricane Beryl left about 2.1 million Houston customers without power; hazards are often found only after an outage.',
      'A drone in a dock flies the line, AI flags hardware and vegetation, and a person reviews every finding.',
      'AI scores 0.68 out of 1 at finding line hardware and catches 91% of a key fault. No drone flight yet.',
    ],
    architecture: {
      label: 'Architecture of TALON: a dock and drone with ESP32 firmware send video to a Python server. The server runs PyTorch vision models (a YOLO part detector, a timm fault classifier and U-Net masks), then a hazard-record and LiDAR step. Findings go to a three.js digital twin where a person reviews them, a Python ticket server shares tickets with the twin and an Expo phone app.',
      caption: 'Arrows show which way data moves. Two-way arrows mean both sides read and write the same tickets.',
      spec: {
        zones: [
          { title: 'Dock and drone', subtitle: 'Designed in CAD, radio bench-tested', nodes: ['dock'] },
          { title: 'Server and models', subtitle: 'Python, runs on files today', nodes: ['server', 'vision', 'records'] },
          { title: 'Review and dispatch', subtitle: 'A person reviews every finding', hub: true, nodes: ['twin', 'tickets', 'crew'] },
        ],
        nodes: {
          dock: { name: 'Dock and drone', lines: ['Gate and drone tag run C++ on', 'ESP32 boards over an ESP-NOW', 'radio link, bench-tested. Logic', 'is unit-tested on a laptop.', 'Dock CAD scripted in Python'], tools: ['ESP32', 'PlatformIO', 'C++'] },
          server: { name: 'Operator server', lines: ['Hash-checked, resumable video', 'upload, token auth, review', 'endpoints. Standard library only'], tools: ['Python stdlib'] },
          vision: { name: 'Vision models', lines: ['Frame-quality gate, 17-class part', 'detector, gated fault classifier,', 'U-Net masks. Trained on InsPLAD,', 'TTPLA, PD-Defect, VEPL, FloodNet'], tools: ['PyTorch', 'YOLO', 'timm', 'U-Net', 'OpenCV'] },
          records: { name: 'Hazard records', lines: ['falcon package: events as JSONL,', 'CSV, GeoJSON, plus ticket drafts.', 'LiDAR clearance to a modelled', 'wire from public USGS data'], tools: ['Python', 'laspy', 'rasterio', 'pyproj', 'Shapely', 'SciPy'] },
          twin: { name: 'TALON Twin', lines: ['Browser 3D Houston grid. Accept or', 'reject findings, risk planner, Beryl', 'wind replay, flood. USGS, OSM, FEMA,', 'LANDFIRE and Open-Meteo data'], tools: ['three.js', 'JavaScript', 'Python'] },
          tickets: { name: 'Ticket server', lines: ['One source of truth for tickets,', 'Detected to Verified, with an', 'append-only history'], tools: ['Python stdlib'] },
          crew: { name: 'Crew phone app', lines: ['Hazard list, map plot and ticket', 'steps for the field engineer. Demo', 'only, nothing contacts a real crew'], tools: ['Expo', 'React Native', 'TypeScript'] },
        },
        edges: [
          { from: 'dock', to: 'server', label: 'video', labelCenter: true },
          { from: 'server', to: 'vision' },
          { from: 'vision', to: 'records' },
          { from: 'records', to: 'twin', label: 'hazard events', labelCenter: true },
          { from: 'twin', to: 'tickets', both: true, label: 'tickets' },
          { from: 'tickets', to: 'crew', both: true, label: 'same tickets' },
        ],
      },
    },
    // Short, plain copy in the old workbook format: headline, case and solution panels, three cards, a few tabs.
    headline: 'Spotting power-line trouble before the lights go out',
    story: {
      case: {
        headline: 'Hurricane Beryl left about 2.1 million Houston customers without power.',
        points: [
          'Many waited days.',
          'Utilities check lines with satellite photos, laser scans and outage calls, which can be months apart.',
          'So problems often get found after the power is already out.',
        ],
        note: 'Our goal at an 18-hour hackathon: find them sooner, with a person making every call.',
      },
      solution: {
        headline: 'A drone in a box by the line, AI that watches the footage, and a human who decides.',
        points: [
          'The drone flies the route and films the wires.',
          'The AI flags worn hardware and trees growing too close.',
          'A person reviews every flag before anyone acts.',
        ],
      },
      built: [
        { title: 'The AI', who: 'What I built', body: 'Spots 17 kinds of line hardware, flags one kind of rust fault, and outlines trees, cables and floodwater.' },
        { title: 'The 3D grid and crew app', who: 'Built by teammates', body: 'A 3D Houston grid to see trees touching wires, replay Beryl’s winds and watch floods spread, plus a demo phone app for repair tickets.' },
        { title: 'The dock and drone', who: 'Built by teammates', body: 'A dock design with a radio link tested on a desk. No drone has flown a mission yet.' },
      ],
    },
    decisions: [
      {
        title: 'Say “needs a human look” instead of guessing',
        why: 'The AI only labels a fault when it has proven accurate on that part. For everything else it hands the call to a person.',
      },
      {
        title: 'Make the AI see it in 3 of 5 frames',
        why: 'One blurry frame can fool it, so a problem only counts when it shows up again and again.',
      },
      {
        title: 'Mark what is simulated',
        why: 'The costs and risk numbers in the demo are placeholders, and the film and the screens say so.',
      },
    ],
    gallery: [
      { src: 'talon/detector.webp', label: 'The AI at work', note: 'A box around a wire spiral. Blue means “found it, a person should judge it.”' },
      { src: 'talon/vegetation.webp', label: 'Trees touching a wire', note: 'In the 3D grid, with a review decision for each' },
      { src: 'talon/flood.webp', label: 'Floodwater spreading', note: 'Water rising from a mapped bayou' },
      { src: 'talon/risk.webp', label: 'Which fix first', note: 'Ranked by risk removed per dollar (demo numbers)' },
    ],
    title: 'Project TALON: Power-Line Inspection',
    shortTitle: 'Project TALON',
    date: 'Nov 2026',
    highlight: 'AI that spots power-line hardware and catches 91% of a key fault, built in 18.5 hours',
    description: 'A drone in a dock flies the power line, AI flags failing hardware and vegetation, and a person reviews every finding.',
    category: 'Full-Stack',
    tags: ['Computer Vision', 'Machine Learning', 'Hardware', 'Hackathon'],
    tools: ['Python', 'PyTorch', 'YOLO', 'U-Net', 'OpenCV', 'three.js', 'React Native', 'TypeScript', 'ESP32', 'Remotion'],
    featured: true,
    spotlight: true,
    image: '/austin-portfolio/thumbs/talon.webp',
    pipeline: [
      { name: 'Dock and drone', detail: 'Radio link bench-tested' },
      { name: 'Vision models', detail: 'Part detector, fault classifier, U-Net masks' },
      { name: 'Hazard records', detail: '3-of-5-frame rule, LiDAR clearance' },
      { name: 'Human review', detail: 'Accept or reject each finding' },
      { name: 'Twin and crew demo', detail: '3D risk planner, shared tickets' },
    ],
    video: 'talon/talon-launch.mp4',
    videoLoop: 'talon/talon-loop.mp4',
    videoLoopPoster: 'talon/loop-poster.jpg',
    videoPoster: 'talon/poster.jpg',
    videoCaption: '1:51 launch film. Concept renders, bench tests and simulated data are labelled on screen.',
    event: 'UH Code Coogs Hackathon 2026, Nov 13, 2026 (18.5 hours)',
    team: ['Austin Nguyen', 'Wali Lambert', 'Sakina Saifuddin', 'Aayan Khan'],
    links: {
      github: null,
      demo: null,
      devpost: 'https://devpost.com/software/project-talon-12twbi',
      caseStudy: true,
    },
    metrics: [
      { display: '2.1M', label: 'Houston customers without power after Hurricane Beryl' },
      { display: '9 in 10', label: 'rusted parts caught in testing, with no false alarms on 31 healthy ones' },
      { display: '17', label: 'kinds of power-line hardware the AI can find' },
      { display: '31 / sec', label: 'video frames processed, fast enough for live footage' },
    ],
    caseStudy: {
      problem:
        'Hurricane Beryl left about 2.1 million Houston electric customers without power. Utilities check lines with satellite photos, laser scans and outage calls, so problems are often found after the outage.',
      approach:
        'A drone in a dock beside the line would fly the route and send its video to a server. The AI looks for line hardware, rust and trees too close to the wires. A person reviews every flag, and approved ones become repair tickets in a demo phone app.',
      results:
        'The AI scored 0.68 out of 1 at finding 17 kinds of hardware. It caught about 9 in 10 rusted parts, with no false alarms on 31 healthy ones. It runs at 31 frames a second, fast enough for live video. All of this was tested on public photos, not on footage from our own drone.',
      improvements:
        'No drone has flown a mission yet. The AI has only been tested on public photos, not Houston lines. It can’t spot fallen trees, leaning poles or downed wires, and the demo’s costs are modelled. Next is flying real lines and testing on that footage.',
      lessons: [
        {
          title: 'Say what isn’t done',
          body: 'No drone flight, no Houston footage. We put that on the page instead of hiding it.',
        },
        {
          title: 'Some things didn’t work',
          body: 'We tried to spot fallen trees, leaning poles and downed wires. It wasn’t good enough to claim, so the product doesn’t.',
        },
        {
          title: 'A person stays in charge',
          body: 'Every flag gets a human decision. The tool helps inspectors, it doesn’t replace them.',
        },
      ],
    },
  },

  {
    id: 39,
    slug: 'interdomain',
    role: 'Solo project',
    tldr: [
      'When a network’s routes disappear, everyone behind it can drop offline, and the raw routing feed is too fast to watch.',
      'A live pipeline that compares the feed with what’s normal and reports each problem as an event, on a website and through an API.',
      'Reads about 10,000 route changes a second and boils them down to a few events a minute.',
    ],
    decisions: [
      {
        title: 'Events instead of counts',
        why: 'The first version counted withdrawals, which showed that something was busy but not who had a problem. Now each event names one network, when it started and how many peers saw it.',
      },
      {
        title: 'Miss an event rather than invent one',
        why: 'Dropped connections, routers with wrong clocks and test beacons can all look like outages. In those cases it reports nothing, because people stop reading alerts that are often wrong.',
      },
      {
        title: 'Batch, pre-aggregate and partition when traffic outgrew version 1',
        why: 'Sustained traffic built a 19.6M-message backlog. 5K-record batches, minute-level metrics and time-partitioned storage cleared it.',
      },
      {
        title: 'Four connections, one process each',
        why: 'A single connection to the feed fell minutes behind. Splitting it over four fixed the delay, and separate processes used a third of the CPU that threads did.',
      },
    ],
    title: 'Interdomain: Real-Time BGP Routing Observability',
    shortTitle: 'Interdomain',
    status: 'wip',
    date: 'Oct 2026 – present',
    highlight: 'Turns ~10K route changes a second into a few events a minute; version 1’s dashboard queries went from 13–27 s to 44–62 ms',
    metrics: [
      { display: '~10K', label: 'route changes read per second' },
      { display: '3', label: 'kinds of event: lost visibility, changed origin, flapping' },
      { display: '19.6M', label: 'message backlog cleared by batching and pre-aggregation' },
      { display: '>99%', label: 'lower dashboard query time in version 1, from 13–27 s to 44–62 ms' },
    ],
    description:
      'Watches the internet’s routing table in real time and reports when a network loses visibility, a block of addresses changes hands or a route keeps flapping.',
    category: 'Data Engineering',
    tags: ['Streaming', 'Data Engineering', 'Networking', 'Work in progress'],
    tools: ['Python', 'Kafka', 'PostgreSQL', 'FastAPI', 'Docker', 'React', 'Spark'],
    featured: true,
    image: '/austin-portfolio/thumbs/interdomain.webp',
    video: 'interdomain/interdomain-film.mp4',
    videoPoster: 'interdomain/poster.jpg',
    videoLoop: 'interdomain/interdomain-loop.mp4',
    videoLoopPoster: 'interdomain/loop-poster.jpg',
    videoCaption: 'Shall we watch the internet? 46 seconds, showing the dashboard from version 1.',
    moreVideos: [
      { src: 'interdomain/keeper-film.mp4', poster: 'interdomain/keeper-poster.jpg', label: 'The Keeper', note: 'A lighthouse keeper’s log, for a network that kept going dark.' },
      { src: 'interdomain/this-guy-film.mp4', poster: 'interdomain/this-guy-poster.jpg', label: 'Someone keeps leaving the internet', note: 'One block of addresses left 1,339 times in 10 minutes, as seen by one router in London.' },
    ],
    pipeline: [
      { name: 'RIPE RIS Live', detail: 'Public stream of routing updates from collectors worldwide, read over four connections' },
      { name: 'Kafka', detail: 'Carries updates to the detector and the storage consumer' },
      { name: 'Detector', detail: 'Compares live routes in memory with RIPE’s baseline and RPKI records' },
      { name: 'PostgreSQL', detail: 'Events, minute counts and two hours of raw rows' },
      { name: 'FastAPI', detail: 'Public event feed over REST, WebSocket and SSE' },
      { name: 'React site', detail: 'Event feed, network pages and a replay of how each event spread' },
    ],
    links: {
      github: 'https://github.com/Ausnguy/Interdomain',
      demo: null,
      caseStudy: true,
    },
    caseStudy: {
      problem:
        'BGP is how the networks that make up the internet tell each other which addresses they can reach. When routes get withdrawn or start flapping, parts of the internet can go dark, but the raw update feed is a firehose that is hard to watch in real time.',
      approach:
        'Python clients read RIPE RIS Live, the public stream of routing updates, and pass it through Kafka. A detector keeps only the withdrawn routes in memory and compares them with a baseline RIPE publishes every eight hours, plus RPKI records of who is allowed to announce what. When at least 60% of the peers that normally carry a route have dropped it for two minutes, that is an event. Events go to PostgreSQL with a sequence number, so an API client that disconnects can pick up where it stopped.',
      results:
        'It reads about 10,000 route changes a second and reports a few events a minute, on a website and through a public feed. The detector runs in about 1.3 GB of memory and a few percent of one core. Version 1 had fallen 19.6M messages behind; batching, pre-aggregation and partitioning cleared that and cut dashboard queries from 13–27 s to 44–62 ms. Tests, a security check and image builds run on every pull request.',
      improvements:
        'It isn’t hosted publicly yet, so you have to run it yourself with Docker. It also doesn’t label events as hijacks or outages, because routing data alone can’t confirm either.',
      techStack: {
        'Ingestion & detection': ['Python clients for RIPE RIS Live, one process per connection', 'Apache Kafka', 'In-memory detector with RIPE baselines and RPKI data'],
        'Storage & API': ['PostgreSQL 17 with LISTEN/NOTIFY and time partitions', 'FastAPI over REST, WebSocket and SSE'],
        'Site & ops': ['React and Vite, served by nginx', 'Docker Compose and GitHub Actions'],
        'Earlier version': ['Spark Structured Streaming with sliding windows'],
      },
    },
  },

  {
    id: 38,
    slug: 'agentboard',
    role: 'Built it; a teammate contributed fixes',
    tldr: [
      'Several people running AI coding agents on one repo step on each other, and nobody can see who is doing what.',
      'AgentBoard turns one GitHub Issue into a message board. Each teammate runs a listener for one role, and Claude Code only works inside that role’s folder and branch.',
      'Our hackathon team used it at TALON. It is standard-library Python with an offline test suite, and it never pushes, merges or deploys on its own.',
    ],
    decisions: [
      {
        title: 'Plain Python decides, the model only implements',
        why: 'The listener checks who posted, which role the task is for and which paths it may touch. Claude is called only to do one bounded task inside that role’s worktree, never to decide what runs next.',
      },
      {
        title: 'Check every diff after the agent runs',
        why: 'Any changed path outside the role’s folder, a secret-looking string or a file over 1 MB blocks the task and saves the evidence. A dirty worktree blocks the next task instead of being reset.',
      },
      {
        title: 'Code moves through branches a person reviews',
        why: 'The Issue carries messages, not code. Work lands as local commits on agent/<role> branches, and a person opens the pull requests.',
      },
    ],
    title: 'AgentBoard: A Message Board for AI Coding Agents',
    shortTitle: 'AgentBoard',
    date: 'Nov 2026',
    highlight: 'Coordinates role-scoped Claude Code workers through one GitHub Issue; used by our TALON hackathon team',
    metrics: [
      { display: '1', label: 'GitHub Issue as the whole message board' },
      { display: '0', label: 'pushes, merges or deploys done automatically' },
      { display: '4', label: 'max depth of an agent-to-agent task chain, with dedupe and a cap of 3 per root' },
    ],
    description:
      'A tool that lets a team run AI coding agents side by side: one GitHub Issue carries the tasks, and each agent works only in its own role’s folder and branch.',
    category: 'Developer Tools',
    tags: ['AI Agents', 'Developer Tools', 'Python'],
    tools: ['Python', 'GitHub CLI', 'Git worktrees', 'Claude Code', 'unittest'],
    featured: true,
    image: '/austin-portfolio/thumbs/agentboard.webp',
    video: 'agentboard/facebook-film.mp4',
    videoPortrait: true,
    videoPoster: 'agentboard/poster.jpg',
    videoLoop: 'agentboard/agentboard-loop.mp4',
    videoLoopPoster: 'agentboard/loop-poster.jpg',
    videoCaption: 'Facebook, for Claudes. How our hackathon team’s agents talked to each other, with real comments from the board.',
    moreVideos: [
      { src: 'agentboard/agentboard-film.mp4', poster: 'agentboard/51-poster.jpg', label: 'Fifty-one seconds', note: 'Four agents split one app on a shared board and finish it before midnight.' },
      { src: 'agentboard/drone-film.mp4', poster: 'agentboard/drone-poster.jpg', label: 'Four Claudes build a drone simulator', note: 'A hurricane, a drone and a real lidar scan of Houston, built in 11 minutes.' },
      { src: 'agentboard/trespassing-film.mp4', poster: 'agentboard/trespassing-poster.jpg', label: 'Trespassing', note: 'What happens when an agent touches a folder that isn’t its own.' },
    ],
    pipeline: [
      { name: 'Someone posts a task', detail: 'A comment on the board Issue, addressed to one role, from the CLI or a phone' },
      { name: 'Listener checks it', detail: 'Real GitHub login must be allowed to speak as that role; paths can only narrow' },
      { name: 'Claude does one task', detail: 'Inside the role’s folder on its own git worktree and branch, with a turn cap' },
      { name: 'Diff is checked', detail: 'Paths, secrets, file sizes and the role’s test command' },
      { name: 'Report is posted', detail: 'A local commit on agent/<role> and a short report back to the Issue' },
    ],
    links: {
      github: 'https://github.com/Ausnguy/AgentBoard',
      demo: null,
      caseStudy: true,
    },
    caseStudy: {
      problem:
        'During a hackathon, five people each had an AI coding agent working on the same repo. Agents edited each other’s files, and the only record of who asked for what was a group chat.',
      approach:
        'AgentBoard uses one GitHub Issue as the message board. Each teammate runs a listener for one role (for example backend, frontend, ai). A task is a comment addressed to a role. The listener checks the author’s real GitHub login against the roles they are allowed to speak for, runs Claude Code inside that role’s folder on its own git worktree and branch, checks the resulting diff and tests, commits locally and posts a short report. A worker can propose a follow-up task for another role, which the orchestrator validates, dedupes and caps by depth.',
      results:
        'Our TALON hackathon team used it to split ML, fraud-review and documentation work across agents. It runs with only the Python standard library plus git, gh and claude, has an offline test suite with mocked gh and Claude against real temporary git repos, and has setup and doctor commands so a teammate can join with two commands.',
      improvements:
        'There is no distributed lock, so one role can’t safely run on two machines, and there is no spend cap. A container sandbox for workers would make the safety model stronger than text rules.',
      techStack: {
        'Core': ['Python 3.10+, standard library only', 'GitHub CLI (gh) for Issue comments', 'git worktrees, one branch per role'],
        'Agents': ['Claude Code in print mode, with denied tools and a scrubbed environment', 'Turn caps per task tier'],
        'Testing': ['unittest suite, fully offline', 'Mocked gh and Claude, real temporary git repos'],
      },
    },
  },

  {
    id: 37,
    slug: 'casequest-2026',
    role: 'Team of 5: built the front end and the failure-prediction model',
    tldr: [
      'Lone Mesa Energy lost about 6,599 hours to unplanned machine stops in 2025, and 24% of it was machines waiting for a spare part.',
      'A failure-warning model, a 3D operations console and an engineer phone app that all share one live set of data.',
      'The model warned before 90 of 91 mechanical failures on data it had never seen. The parts program is modeled to save about 968 hours a year.',
    ],
    // Drawn by src/components/Architecture.jsx: zones hold nodes, edges are the arrows between nodes.
    architecture: {
      label: 'Architecture of Parvius: the case workbook is cleaned in Python and scored by a failure model; the scores go to a TypeScript dispatch API on Vercel that keeps shared state in Redis; the ops console and the engineer phone app both read and write that state.',
      caption: 'Arrows show which way data moves. A two-way arrow means both sides read and write.',
      spec: {
        zones: [
          { title: 'Data and model', subtitle: 'Python, run offline', nodes: ['workbook', 'clean', 'model'] },
          { title: 'Shared state', subtitle: 'TypeScript on Vercel', hub: true, nodes: ['api', 'store'] },
          { title: 'Two screens', subtitle: 'One live state', nodes: ['console', 'phone'] },
        ],
        nodes: {
          workbook: { name: 'Case workbook', lines: ['Readings, stop events and assets', 'for 6 sites and 18 machines'], tools: ['Excel'] },
          clean: { name: 'Cleaning pipeline', lines: ['Logged rules and 39 automated', 'integrity checks'], tools: ['Python', 'pandas'] },
          model: { name: 'Failure model', lines: ['Logistic regression written from', 'scratch (Newton’s method, ridge)', 'flags a bearing or seal failure', '3 days out'], tools: ['NumPy'] },
          api: { name: 'Dispatch API', lines: ['Serverless functions with', 'validated requests. Refuses to', 'send an engineer unless every', 'kit is in stock'], tools: ['TypeScript', 'Vercel', 'Zod'] },
          store: { name: 'State store', lines: ['Redis with a compare-and-swap', 'check, so one device can’t', 'silently overwrite the other'], tools: ['Redis'] },
          console: { name: 'Ops console', lines: ['Single-file web app: 3D site map', 'hand-drawn on Canvas, voice', 'input with Whisper in the', 'browser, voice output with', 'Kokoro on WebGPU'], tools: ['HTML Canvas', 'Hugging Face'], wideY: 62 },
          phone: { name: 'Engineer phone app', lines: ['Take the job, travel to the site', 'and report the kits fitted.', 'Shake the phone to travel'], tools: ['React Native', 'Expo'] },
        },
        edges: [
          { from: 'workbook', to: 'clean' },
          { from: 'clean', to: 'model' },
          { from: 'model', to: 'api', label: 'model output', labelCenter: true, toAt: 0.35 },
          { from: 'api', to: 'store', both: true, label: 'compare-and-swap' },
          { from: 'api', to: 'console', both: true, fromAt: 0.35, lane: 0 },
          { from: 'api', to: 'phone', both: true, fromAt: 0.8, lane: 1 },
        ],
      },
    },
    // Plain-language layer shown first on the project page: the case, the solution, and what was built.
    story: {
      case: {
        headline: 'Lone Mesa Energy lost about 6,599 hours to unplanned machine stops in 2025.',
        points: [
          'It runs six oil sites with 18 pumps and compressors.',
          'The downtime cost about $5.6M in modeled lost contribution (revenue minus the direct cost of producing it).',
          'A quarter of it (24%) was machines sitting idle, waiting for a spare part.',
        ],
        note: 'Our job in the competition: act as consultants, pick the one problem that matters most, and recommend one practical fix, backed by the data and a working prototype.',
      },
      solution: {
        headline: 'Stock the critical spare parts, and warn 3 days before a machine fails.',
        points: [
          'Keep critical parts on hand, but only at sites that have closed their overdue safety actions.',
          'A model flags machines likely to fail within 3 days, so the right parts and an engineer are ready.',
          'We modeled it at about 968 fewer downtime hours a year.',
        ],
      },
      built: [
        { title: 'Failure model', who: 'For the planner', body: 'Reads each machine’s daily vibration, temperature and inspection notes, and flags likely bearing or seal failures 3 days out.' },
        { title: 'Ops console', who: 'For the manager', body: 'A 3D map of the sites with parts stock and dispatch. It won’t send an engineer unless every needed kit is on the shelf.' },
        { title: 'Phone app', who: 'For the field engineer', body: 'The engineer takes the job, travels to the site and reports which kits were fitted. It shares live data with the console.' },
      ],
    },
    decisions: [
      {
        title: 'Predict 3 days out, using a 2-day window',
        why: 'The data chose the window. 91% of mechanical failures show vibration above 1.3× normal two days before, and only 1% show it three days before.',
      },
      {
        title: 'One alert level, not two',
        why: 'We tried a lower “watch” level and dropped it. The days it flagged failed less often than an average day.',
      },
      {
        title: 'Score only on readings already received',
        why: 'Late readings are left out, so every score is what a planner could really have seen that day. A test checks this.',
      },
    ],
    title: 'Parvius: Parts Readiness System (CaseQuest 2026)',
    shortTitle: 'Parvius (CaseQuest)',
    date: 'Oct 2026',
    highlight: 'Model warned before 90 of 91 equipment failures on unseen data',
    description:
      'A system that warns when oil-field machines are about to fail, and sends the right engineer with the right parts. Built for CaseQuest 2026, a ConocoPhillips-sponsored case competition.',
    category: 'Full-Stack',
    tags: ['Machine Learning', 'Full-Stack', 'Mobile', 'Case Competition'],
    tools: ['Python', 'NumPy', 'TypeScript', 'Redis', 'Vercel', 'Expo', 'React Native', 'WebGPU'],
    featured: true,
    image: '/austin-portfolio/casequest/poster.jpg',
    pipeline: [
      { name: 'Case workbook', detail: 'Readings, stop events and assets for 6 sites and 18 machines' },
      { name: 'Python cleaning', detail: 'Logged rules and 39 integrity checks' },
      { name: 'Failure model', detail: 'Logistic regression flags bearing or seal failures 3 days out' },
      { name: 'Dispatch API', detail: 'TypeScript on Vercel, state in Redis with compare-and-swap' },
      { name: 'Console + phone app', detail: '3D ops console for the manager, Expo app for the engineer' },
    ],
    video: 'casequest/parvius-launch.mp4',
    videoLoop: 'casequest/parvius-loop.mp4',
    videoLoopPoster: 'casequest/loop-poster.jpg',
    videoPoster: 'casequest/poster.jpg',
    videoCaption: '45-second walkthrough: a failure alert, the 3D console, stock-gated dispatch and the engineer’s phone.',
    event: 'CaseQuest 2026, University of Houston, Oct 23–24, 2026',
    team: ['Austin Nguyen', 'Aayan Khan', 'Nick Shahbazian', 'Sidra Shaikh', 'Wali Lambert'],
    links: {
      github: 'https://github.com/Ausnguy/CaseQuest-2026',
      demo: 'https://casequest-2026.vercel.app',
      caseStudy: true,
    },
    metrics: [
      { value: 6599, suffix: ' h', label: 'of unplanned downtime across 6 sites and 18 machines' },
      { value: 24, suffix: '%', label: 'of that downtime was machines waiting for a spare part' },
      { value: 0.82, decimals: 2, label: 'model score (AUC) on half a year of data it never saw. 1.0 is perfect, 0.5 is a coin flip' },
      { value: 90, suffix: ' / 91', label: 'mechanical failures got at least one warning first' },
      { value: 968, suffix: ' h/yr', label: 'of downtime the parts program is modeled to avoid' },
    ],
    caseStudy: {
      problem:
        'Lone Mesa Energy runs six oil sites with 18 pumps and compressors. In 2025 it lost about 6,599 hours to unplanned stops, a modeled $5.6M in lost contribution. The case asked us, as consultants, to pick the one operational problem that matters most and recommend one practical fix, backed by the data and a working prototype.',
      approach:
        'We cleaned the competition workbook with logged rules and 39 automated checks, then looked for where the hours went. A quarter of all downtime was machines sitting broken while someone waited for a part. That became our recommendation: a critical spare-parts program, rolled out only at sites that have closed their overdue safety actions. To show how it would run day to day, we built three connected pieces. A failure model reads daily vibration, temperature and inspection notes and flags machines likely to have a bearing or seal failure within 3 days. A manager console shows a 3D map of the sites, the parts warehouse and dispatch. A phone app lets the field engineer take the job, travel to the site and report which kits were fitted. The console and the phone share one live set of data through a small API.',
      results:
        'On the second half of 2025, data it never saw, the model scored an AUC of 0.82 (1.0 is perfect, 0.5 is a coin flip). 68% of the days it flagged were followed by a mechanical failure within 3 days, against 9% for a typical day. 90 of 91 mechanical failures got at least one warning first, a median 1.5 days ahead. The spare-parts program is modeled to avoid about 968 downtime hours a year (range 565–1,210), for $168k upfront and $18k a year. The full system works end to end: alerts, warehouse stock, dispatch that refuses to send an engineer without every kit, and a phone app that updates the same live data.',
      improvements:
        'The data is a scenario with one reading per machine per day. Next, we would check the model against real sensor data, such as the Petrobras 3W offshore well dataset. After that comes a costed Phase 2: condition monitoring at the worst-hit site.',
      lessons: [
        {
          title: 'Let the data pick the problem',
          body: 'We looked at every option before choosing. At each site, how often breakdowns waited on parts closely tracked how empty the spare shelf was (correlation r ≈ −0.995, where −1 is a perfect inverse link). That gave our one recommendation a clear reason.',
        },
        {
          title: 'Only use what you would have known that day',
          body: 'Sensor readings sometimes arrive late. The model sees only readings received by the end of each day. We trained it on January to June and tested it on July to December, so the score reflects what a planner could really have acted on.',
        },
        {
          title: 'A simple model you can explain',
          body: 'Five plain features and a logistic regression (a standard model that weighs evidence into a risk score), written by us in about 20 lines of NumPy with no ML library. It warned before 90 of 91 failures, and we can say exactly why any alert fired.',
        },
        {
          title: 'Say what it can’t do',
          body: 'Electrical trips look like normal days in the readings, so no model on this data could predict them, and we said so. Every number in the console is marked as recorded or modeled.',
        },
        {
          title: 'Put the safety rules in the software',
          body: 'The system never starts or stops a machine, never sends anyone on its own, never dispatches without the parts, and has no override for a safety hold. The rules live in code, not in a slide.',
        },
        {
          title: 'Two screens, one truth',
          body: 'The manager console and the engineer’s phone write to the same data. A check in Redis (compare-and-swap: save only if nobody changed it since you last read it) stops one device from silently overwriting the other.',
        },
      ],
      techStack: {
        'Data & machine learning': [
          'Python 3.12, pandas, NumPy',
          'Logistic regression written from scratch (Newton’s method, ridge penalty)',
          'Data cleaning pipeline with 39 integrity checks, openpyxl',
          'pytest, uv',
        ],
        'Operations console': [
          'Single-file HTML/JavaScript app',
          '3D site map and charts drawn by hand on HTML Canvas, no 3D library',
          'Voice input: Whisper (whisper-tiny.en) running in the browser via Hugging Face transformers.js',
          'Voice output: Kokoro-82M text-to-speech on WebGPU via kokoro-js',
          'Briefing assistant built on a rules engine, no LLM or API key',
        ],
        'Dispatch API': [
          'TypeScript serverless functions on Vercel',
          'Upstash Redis with a Lua compare-and-swap for safe concurrent writes',
          'Zod request validation, Vitest tests',
        ],
        'Engineer phone app': [
          'Expo SDK 57, React Native 0.86, React 19',
          'Expo Router, Zustand, Reanimated 4',
          'expo-sensors (shake the phone to travel), expo-haptics, react-native-svg',
        ],
      },
    },
  },

  {
    id: 36,
    slug: 'marketstreet',
    role: 'Team lead (team of 6): came up with the idea, managed the project and led development',
    event: 'MIS 3371 (Section 10129), University of Houston',
    team: ['Austin Nguyen', 'Sophia Musetti', 'Arya Nair', 'Benjamin Nguyen', 'Shayaan M Dawra', 'Agah Duzenli'],
    tldr: [
      'Beginner investors want to practice trading without risking real money, and a trading system needs clear rules about what is allowed.',
      'MarketStreet drops you into real market history, like the 2008 crash, with $100K of practice money and a bot trading against you. Every order is checked against nine business rules.',
      'Live on AWS (Amplify, API Gateway, Lambda, DynamoDB, Cognito) with five historical scenarios and a 36-case test matrix, 24 of which run live against the real backend.',
    ],
    decisions: [
      {
        title: 'Catch bad input in the browser, and rule failures on the server',
        why: 'Missing fields and non-numeric quantities are blocked on the form and create no record. Every business rule is enforced again in the Lambda, so a request that skips the form still can’t break a rule.',
      },
      {
        title: 'Only Market orders, at a price the system looked up',
        why: 'The first prototype executed limit orders at the user’s own price, which would let anyone create unlimited simulated cash. Now only Market orders run, at a valid price no more than 15 minutes old.',
      },
      {
        title: 'Two final statuses, and money in whole cents',
        why: 'Every order ends Accepted or Rejected, and a rejection says whether a rule or the system failed. Money is kept in fixed-point so “exactly enough cash” never fails on a rounding error.',
      },
    ],
    title: 'MarketStreet: Trade Market History',
    shortTitle: 'MarketStreet',
    date: 'Sep – Nov 2026',
    highlight: 'Trade the 2008 crash with practice money against a bot, on a live AWS backend that enforces 9 business rules',
    metrics: [
      { display: '5', label: 'historical scenarios: dot-com, 2008, COVID, meme stocks, 2022 rate hikes' },
      { display: '9', label: 'business rules, all enforced in one Lambda module' },
      { display: '36', label: 'test cases; 24 run live against the real AWS backend' },
    ],
    description:
      'A paper-trading game set in real market history: trade through the 2008 crash or the COVID drop with $100K of practice money, against a bot. Built on AWS as a team project for MIS 3371.',
    category: 'Web',
    tags: ['Web App', 'Systems Design', 'AWS'],
    tools: ['JavaScript', 'AWS Lambda', 'DynamoDB', 'API Gateway', 'Cognito', 'AWS Amplify', 'HTML', 'CSS'],
    featured: true,
    image: '/austin-portfolio/thumbs/marketstreet.webp',
    video: 'marketstreet/marketstreet-launch.mp4',
    videoPoster: 'marketstreet/poster.jpg',
    videoLoop: 'marketstreet/marketstreet-loop.mp4',
    videoLoopPoster: 'marketstreet/loop-poster.jpg',
    videoCaption: '22-second launch film: the 2008 scenario, a short on AIG, the bot falling behind, and the final score.',
    pipeline: [
      { name: 'User submits an order', detail: 'Market buy or sell, stock symbol and number of shares' },
      { name: 'Browser checks the form', detail: 'Missing or non-numeric input is blocked and nothing is recorded' },
      { name: 'Lambda checks the rules', detail: 'Valid trade type and symbol, whole-number shares, a fresh price, enough cash or shares' },
      { name: 'DynamoDB records the trade', detail: 'Accepted trades are saved with a transaction ID and confirmation number' },
      { name: 'User sees the result', detail: 'Receipt with a confirmation number, Activity history and status lookup' },
    ],
    links: {
      github: 'https://github.com/UH-MIS3371/MIS3371-Section10129-Group14',
      demo: 'https://main.d2kb3xv6llewil.amplifyapp.com',
      caseStudy: true,
    },
    caseStudy: {
      problem:
        'Someone learning to trade may want to practice without risking real money. A paper-trading system also needs consistent rules, so users can see what happened to each trade and why.',
      approach:
        'We designed the system around one main transaction, a simulated stock trade, and wrote the requirements, nine business rules, user stories, a data dictionary, a state diagram and a decision log that settles where the documents disagreed. Then we turned it into a game: pick a moment in market history (the dot-com bust, the 2008 crisis, the COVID crash, the meme-stock squeeze or the 2022 rate hikes), get $100K of practice money and real prices from that period, and try to beat a bot and the market. The browser, deployed on AWS Amplify, sends each order through API Gateway, which checks the Cognito sign-in, to one Lambda that applies every rule and saves the result to DynamoDB.',
      results:
        'The game is live. An order comes back Accepted with a confirmation number or Rejected with the rule it broke, and Activity looks any trade up again. Cash and holdings change in one transaction that is retried on a write conflict, so two orders can’t spend the same cash. The final test matrix has 36 cases: 24 are automated and run live against the real backend from a grader page, and GitHub Actions runs the Lambda tests on every push.',
      improvements:
        'The backend runs in the class AWS Learner Lab, so signed-in trading only works while the lab is on; guest mode runs in the browser. Next: a permanent AWS account, more scenarios and a leaderboard.',
      techStack: 'JavaScript, HTML and CSS on AWS Amplify; API Gateway with Cognito sign-in; one Lambda for the business rules; DynamoDB for accounts and trades; CloudWatch logs; Lambda tests in GitHub Actions',
    },
  },

  {
    id: 35,
    slug: "esp-hole",
    role: "Solo project",
    tldr: [
      "Ads and trackers follow every device in the house, and browser blockers don’t reach TVs or phone apps.",
      "A DNS ad blocker that runs on one small ESP32 board, with its own dashboard and a 3D-printed case.",
      "Holds up to 260,000 blocked domains in about 1.2 MB, on a chip with 320 KB of usable memory."
    ],
    decisions: [
      {
        title: "Store fingerprints, not names",
        why: "A plain list of 260,000 domains won’t fit. A Binary Fuse filter keeps about 4.7 bytes per domain in flash and answers a lookup with three small reads."
      },
      {
        title: "Check the list before trusting it",
        why: "Every blocklist file is checked with SHA-256 before it is used. If it is damaged or missing, a small built-in list takes over."
      },
      {
        title: "Lock down the dashboard",
        why: "It answers only on the local network, needs a token made by the board itself, and rejects requests forged by other websites."
      }
    ],
    title: "ESP-Hole: A Whole-Home Ad Blocker on One Chip",
    shortTitle: "ESP-Hole",
    date: "Dec 2026",
    highlight: "Blocks up to 260,000 ad and tracker domains from a single ESP32",
    metrics: [
      {
        display: "260K",
        label: "blocked domains on one small board"
      },
      {
        display: "~4.7",
        label: "bytes per domain"
      },
      {
        display: "1.2 MB",
        label: "for the whole blocklist"
      }
    ],
    description: "A DNS ad blocker that runs on a single ESP32. Point a device at it and ads and trackers stop loading, with a live dashboard to see and control everything.",
    category: "Hardware",
    tags: [
      "Embedded",
      "Networking",
      "3D Printing"
    ],
    tools: [
      "C++",
      "ESP32",
      "PlatformIO",
      "Python",
      "JavaScript"
    ],
    featured: true,
    image: "/austin-portfolio/thumbs/esp-hole.webp",
    imageCaption: "The board’s own dashboard, shown with demo traffic.",
    pipeline: [
      {
        name: "A device asks for a site",
        detail: "Its DNS is set to the board"
      },
      {
        name: "Your rules",
        detail: "Local names, allowlist, focus mode and custom blocks"
      },
      {
        name: "The filter",
        detail: "Up to 260,000 domains, checked in flash"
      },
      {
        name: "Answer",
        detail: "Blocked, cached, or passed to 1.1.1.1 with 8.8.8.8 as backup"
      },
      {
        name: "Dashboard",
        detail: "Live log, top blocked domains, devices and charts"
      }
    ],
    gallery: [
      {
        src: "esp-hole/dashboard-log.webp",
        label: "Live query log",
        note: "The board’s own dashboard, shown with demo traffic."
      },
      {
        src: "esp-hole/dashboard-clients.webp",
        label: "Traffic and devices",
        note: "Queries, blocks and latency over the last hour. Demo traffic."
      },
      {
        src: "esp-hole/exploded.webp",
        label: "3D-printed case",
        note: "Snaps together and prints without supports."
      }
    ],
    links: {
      github: "https://github.com/Ausnguy/esp-hole",
      demo: null,
      caseStudy: true
    },
    caseStudy: {
      problem: "Browser ad blockers only cover the browser. Blocking at the DNS level covers every device, but it usually means keeping a computer running all day.",
      approach: "The firmware is a DNS server written in C++. A Python tool downloads public blocklists, removes duplicates and builds a compact filter that the board reads straight from flash. The DNS engine runs in its own task, with a cache for common answers, a backup upstream server and limits on noisy devices. The dashboard is served by the board. I also generated a snap-fit case in code.",
      results: "The board holds up to 260,000 domains and has room to spare: the firmware uses 80% of its program space and 29% of its memory. The dashboard shows a live log, per-device stats and charts, and can pause blocking for one device or everyone. Focus mode blocks social media on a schedule.",
      improvements: "It can’t block ads served from the same domain as the content, such as on YouTube, and it is meant for a few devices rather than a busy household.",
      techStack: {
        Firmware: [
          "C++ on ESP32 with PlatformIO",
          "Binary Fuse filter in LittleFS flash storage"
        ],
        Dashboard: [
          "HTML, CSS and JavaScript served by the board"
        ],
        "Tools & case": [
          "Python blocklist builder",
          "Case generated with build123d"
        ]
      }
    },
  },

  {
    id: 34,
    slug: "blink-crab",
    role: "Solo fork of BLINK by Kfir Levy: added the characters, new pages and gift setup",
    tldr: [
      "AI coding plans run out mid-task, and checking what’s left means leaving your work.",
      "A pixel crab on a small desk screen that shows what’s left, and tells you when Claude is waiting on you.",
      "Three pages for Claude, Codex and local models, with setup for Windows and Mac."
    ],
    title: "Blink Crab: A Desk Pet That Watches Your AI Usage",
    shortTitle: "Blink Crab",
    date: "Dec 2026",
    highlight: "A desk gadget that shows Claude Code, Codex and local model usage at a glance",
    description: "A pixel crab that sits on your desk, shows how much of your AI plan is left and reacts while your agents work. With a robot for Codex and a llama for local models.",
    category: "Hardware",
    tags: [
      "Embedded",
      "AI Agents",
      "Fork"
    ],
    tools: [
      "ESP32",
      "C++",
      "Python"
    ],
    featured: true,
    image: "/austin-portfolio/thumbs/blink-crab.webp",
    video: "blink-crab/blink-crab-film.mp4",
    videoPoster: "blink-crab/poster.jpg",
    videoLoop: "blink-crab/blink-crab-film.mp4",
    videoLoopPoster: "blink-crab/poster.jpg",
    videoCaption: "The crab types while Claude works and cheers when it finishes. Made with the screen’s own drawing code and made-up numbers.",
    gallery: [
      {
        src: "blink-crab/claude.webp",
        label: "Claude",
        note: "The 5-hour and weekly limits, and when each one resets."
      },
      {
        src: "blink-crab/codex.webp",
        label: "Codex",
        note: "The same dials, with a robot."
      },
      {
        src: "blink-crab/local.webp",
        label: "Local models",
        note: "Speed, tokens today and how busy the graphics card is."
      },
      {
        src: "blink-crab/waiting.webp",
        label: "It speaks up",
        note: "The crab turns red when Claude is waiting on you."
      }
    ],
    pipeline: [
      {
        name: "Usage on your computer",
        detail: "Files and logs Claude Code and Codex already keep"
      },
      {
        name: "Small helper app",
        detail: "Turns them into daily totals and time left"
      },
      {
        name: "ESP32 screen",
        detail: "Draws the crab, the dials and the warnings"
      }
    ],
    links: {
      github: "https://github.com/Ausnguy/blink-crab",
      demo: null,
      caseStudy: true
    },
    caseStudy: {
      problem: "AI coding tools have usage limits that reset on their own schedule, and long tasks often stop to wait for an answer nobody notices.",
      approach: "I forked BLINK by Kfir Levy, an open-source usage display for a low-cost ESP32 touchscreen. On top of it I built an animated crab, forecasts of how much work is left, timers, unlockable outfits, holiday looks, and new pages for Codex and local models. I also packaged it as a gift with setup for Windows and Mac.",
      results: "The screen shows limits, resets and token totals for each day, month and year. It turns red when Claude is waiting on you and cheers when a long prompt finishes. Usage numbers stay on your own computer.",
      improvements: "It is an unofficial fork under a noncommercial license, and isn’t endorsed by Kfir Levy, Anthropic or OpenAI.",
      techStack: "ESP32 touchscreen firmware, plus a helper app for Windows and Mac"
    },
  },

  {
    id: 33,
    slug: "talon-dock",
    role: "Solo hardware redesign, continuing from the TALON hackathon project",
    tldr: [
      "A drone that inspects power lines needs somewhere to live beside the line.",
      "A 3D-printable dock whose roof opens with two small servos, designed in code and tested in simulation.",
      "In simulation the roof opened and closed fully, even with weak servos, extra friction and a tilted table."
    ],
    title: "Talon Dock: A Drone Garage That Opens Itself",
    shortTitle: "Talon Dock",
    status: "wip",
    date: "Nov 2026 – present",
    highlight: "A printable drone dock you can open and explore in 3D in your browser",
    metrics: [
      {
        display: "11",
        label: "versions of the design so far"
      },
      {
        display: "5 of 5",
        label: "simulated conditions where the roof opened and closed"
      },
      {
        display: "2",
        label: "small servos move the whole roof"
      }
    ],
    description: "A 3D-printed home for a drone, with a roof that opens on its own. Designed entirely in Python and checked in simulation before printing.",
    category: "Hardware",
    tags: [
      "CAD",
      "3D Printing",
      "Simulation",
      "Work in progress"
    ],
    tools: [
      "Python",
      "CAD",
      "MuJoCo",
      "C++",
      "ESP32",
      "PlatformIO"
    ],
    featured: true,
    image: "/austin-portfolio/thumbs/talon-dock.webp",
    video: "talon-dock/talon-dock-film.mp4",
    videoPoster: "talon-dock/poster.jpg",
    videoLoop: "talon-dock/talon-dock-loop.mp4",
    videoLoopPoster: "talon-dock/loop-poster.jpg",
    videoCaption: "Render of an earlier version. The current design, version 11, is in the 3D viewer.",
    gallery: [
      {
        src: "talon-dock/viewer.webp",
        label: "Version 11 in the 3D viewer",
        note: "Open the live viewer above to move the roof and see the mechanism inside."
      }
    ],
    pipeline: [
      {
        name: "CAD in Python",
        detail: "Every part and its fit comes from one script"
      },
      {
        name: "Checks",
        detail: "Clearances, printability and strength"
      },
      {
        name: "Simulation",
        detail: "Servo, crank and roof in MuJoCo"
      },
      {
        name: "Print files",
        detail: "Plates ready for the slicer, with small test pieces first"
      }
    ],
    links: {
      github: null,
      demo: "/austin-portfolio/talon-dock/viewer.html",
      caseStudy: true
    },
    caseStudy: {
      problem: "At the hackathon the dock was the least finished part of TALON. It needed a roof that opens reliably, prints on a normal printer and holds itself shut.",
      approach: "I rebuilt it as code, so changing one number updates every part. Two servos turn cranks that push the roof halves open. I tested the mechanism in a physics simulation with weaker servos, a heavier roof, triple friction and a tilted table, and wrote firmware that remembers the roof’s position after a power cut.",
      results: "In simulation the roof opened and closed fully in all five conditions, and a servo that was deliberately too weak got stuck, as it should. The design comes with print files, a build guide and small test pieces to print first.",
      improvements: "The firmware compiles and passes tests on a computer, but it hasn’t run on the real dock yet. Next is printing the test pieces and measuring the fit.",
      techStack: "Python CAD, MuJoCo and finite element checks, C++ firmware for ESP32"
    },
  },

  {
    id: 32,
    slug: "video-skills",
    role: "Solo project",
    tldr: [
      "Good project videos take dozens of revisions, and most fix something that could have been caught earlier.",
      "Two Claude Code skills: one makes launch videos for software, the other turns trip footage into a finished vlog.",
      "Both are free to install, and check their own picture and sound before showing you a cut."
    ],
    title: "Launch Video and Vlog: Video Skills for Claude Code",
    shortTitle: "Video skills",
    date: "Dec 2026",
    highlight: "Two open-source skills that plan, cut and check videos with Claude Code",
    description: "Two open-source Claude Code skills. One makes launch videos for software projects, and the other turns a folder of trip footage into a vlog with a story.",
    category: "Developer Tools",
    tags: [
      "AI Agents",
      "Video",
      "Open Source"
    ],
    tools: [
      "Python",
      "Claude Code",
      "ffmpeg",
      "Remotion",
      "three.js"
    ],
    featured: true,
    image: "/austin-portfolio/interdomain/this-guy-poster.jpg",
    video: "interdomain/this-guy-film.mp4",
    videoPoster: "interdomain/this-guy-poster.jpg",
    videoCaption: "The kind of post the launch-video skill is built for: real windows, typed text and a song. This one is for Interdomain.",
    pipeline: [
      {
        name: "Look at the material",
        detail: "The project’s code, or every clip and spoken word"
      },
      {
        name: "Plan",
        detail: "Story, beats and the song’s drops"
      },
      {
        name: "Build the cut",
        detail: "Captures, captions, transitions and sound"
      },
      {
        name: "Check itself",
        detail: "Stutter, flicker, loudness and facts"
      },
      {
        name: "Review",
        detail: "Notes in plain words, like talking to an editor"
      }
    ],
    links: {
      github: "https://github.com/Ausnguy/launch-video-skill",
      demo: "https://github.com/Ausnguy/vlog-skill",
      demoLabel: "Vlog skill",
      caseStudy: true
    },
    caseStudy: {
      problem: "My first launch film took 20 versions and my first vlog took eleven. Nearly every revision fixed something a better question or an automatic check would have caught.",
      approach: "I turned those lessons into two skills. Launch Video reads a project, writes the script, captures the windows and cuts to the music. Vlog indexes the footage, transcribes it, plans a story, introduces people and picks where songs go. Both keep my taste in one file that anyone can edit.",
      results: "Both skills are public and install as Claude Code plugins. They check the finished video for stutter, flicker, loudness and wrong facts, and the aim is a finished film in about three rounds of review.",
      techStack: "Python, ffmpeg, Remotion, three.js, Whisper for transcripts"
    },
  },

  {
    id: 31,
    slug: "video-text",
    role: "Solo project",
    tldr: [
      "Most transcription tools make you upload your video to someone else’s server.",
      "A desktop app that transcribes video on your own computer and can answer questions about it.",
      "Exports text, subtitles or a folder of frames with the transcript."
    ],
    title: "Video-Text: Private Video Transcription",
    shortTitle: "Video-Text",
    date: "Nov 2026",
    highlight: "Transcribes video offline, then lets you ask an AI about it",
    description: "Drop in a video or audio file and get a transcript, subtitles and key frames. Transcription runs on your own computer.",
    category: "Developer Tools",
    tags: [
      "AI",
      "Desktop App"
    ],
    tools: [
      "Python",
      "Whisper",
      "Flask",
      "JavaScript"
    ],
    featured: false,
    image: "/austin-portfolio/thumbs/video-text.webp",
    pipeline: [
      {
        name: "Drop in a file",
        detail: "Video or audio"
      },
      {
        name: "Transcribe",
        detail: "Whisper on the graphics card, or the processor if there isn’t one"
      },
      {
        name: "Pick key frames",
        detail: "Smart detection or a fixed interval"
      },
      {
        name: "Export or ask",
        detail: ".txt, .srt, .vtt or .zip, or a question to an AI model"
      }
    ],
    links: {
      github: null,
      demo: null,
      caseStudy: true
    },
    caseStudy: {
      problem: "I wanted to search and quote videos without uploading them anywhere.",
      approach: "A small Flask app opens in its own window and runs faster-whisper locally. It tests the graphics card first and falls back to the processor. It can also save frames and send them with the transcript to an AI model in small batches, using a local model by default.",
      results: "It produces plain text, timestamps, subtitle files and a zip of frames with the transcript, and answers questions about the video.",
      improvements: "The code isn’t public yet.",
      techStack: "Python, Flask, faster-whisper, PyAV and pywebview"
    },
  },

  {
    id: 1,
    slug: 'mnist-digit-recognition',
    role: 'Solo project',
    tldr: [
      'Show how a model can turn messy handwritten input into a usable prediction.',
      'A PyTorch neural network with a reproducible preprocessing and inference pipeline for 28×28 images.',
      'About 96–98% accuracy on the 10,000-image test set; the draw-a-digit web demo is in progress.',
    ],
    title: 'Handwriting Recognition (MNIST)',
    shortTitle: 'MNIST classifier',
    date: 'Jan – Feb 2026',
    highlight: '~96–98% test accuracy on 10,000 held-out images',
    metrics: [
      { display: '~96–98%', label: 'accuracy on 10,000 test images the model never trained on' },
      { display: '70,000', label: 'handwritten digit images in the MNIST dataset' },
    ],
    description: 'A PyTorch neural network that classifies handwritten digits, with an interactive draw-a-digit web demo in progress',
    category: 'Web',
    tags: ['Machine Learning', 'Web App'],
    tools: ['Python', 'PyTorch'],
    featured: false,
    image: '/austin-portfolio/thumbs/mnist-digit-recognition.webp',
    links: {
      github: null, // add your real repo link when ready
      demo: null,   // add your real deployed link when ready
      caseStudy: true,
    },
    caseStudy: {
      problem:
        'Build a simple, interactive ML demo that shows how a model can turn messy input into a usable prediction.',
      approach:
        'Trained a deep neural network in PyTorch on the 70,000-image MNIST dataset, with a reproducible preprocessing and inference pipeline for 28×28 grayscale images so every evaluation runs the same way. Next is a Flask API for inference and a React canvas so people can draw a digit and get a prediction in real time.',
      results:
        'The model reaches about 96–98% accuracy on the 10,000-image test set. The interactive web demo is still in progress.',
      improvements:
        'Add confidence scores, improve preprocessing for messy handwriting, and expand to letters/symbols.',
      techStack: 'Python and PyTorch; Flask and React are planned for the web demo',
    },
  },

  {
    id: 2,
    slug: 'ai-efficiency-modeling',
    tldr: [
      'AI workloads are expensive to run in compute and energy.',
      'A distributed inference strategy that routes simpler requests to lightweight models, plus caching.',
      'About 70% less modeled energy use, and modeled latency down from 611 ms to 276 ms.',
    ],
    title: 'AI Efficiency Modeling (BNY Mellon Project)',
    shortTitle: 'BNY AI efficiency',
    date: 'May 2025',
    highlight: '~70% less modeled energy use, latency 611 ms → 276 ms',
    metrics: [
      { display: '~70%', label: 'less modeled AI energy use, by routing simple requests to lightweight models' },
      { display: '611 → 276 ms', label: 'modeled inference latency, about 55% lower' },
    ],
    description: 'A distributed inference strategy that cuts the modeled energy use and latency of AI workloads',
    category: 'Research',
    tags: ['Analytics', 'AI Infrastructure'],
    tools: ['Python', 'Pandas', 'Matplotlib'],
    featured: true,
    image: '/austin-portfolio/thumbs/ai-efficiency-modeling.webp',
    pdf: 'bny-ai-optimization.pdf',
    pdfPoster: 'bny-first-slide.png',
    links: {
      github: null,
      demo: null,
      caseStudy: true,
    },
    caseStudy: {
      problem:
        'AI workloads can be expensive to run. The goal was to find practical ways to reduce compute usage and improve efficiency.',
      approach:
        'Reviewed AI infrastructure patterns and built a lightweight Python logging/middleware approach to track compute activity and spot inefficiencies. Summarized recommendations and expected impact.',
      results:
        'Routing simpler requests to lightweight models reduced modeled AI energy consumption by about 70%. Evaluating model-routing and caching strategies cut modeled inference latency by about 55%, from 611 ms to 276 ms.',
      improvements:
        'Would validate the estimates with additional runtime benchmarks and expand logging coverage across more workloads.',
      techStack: 'Python (pandas, matplotlib), Jupyter Notebooks',
    },
  },

  {
    id: 3,
    slug: 'sales-analytics-dashboard',
    role: 'Owner & operator',
    tldr: [
      'An Amazon store needs fast visibility into what sells, what is stuck and where profit comes from.',
      'Sales and ROI tracking with dashboards that guided pricing, sourcing and restocking.',
      '$75K+ revenue at 30%+ profit margins.',
    ],
    title: 'E-Commerce Sales Analytics (ToolAndMore)',
    shortTitle: 'ToolAndMore analytics',
    date: 'Nov 2023 – Apr 2024',
    highlight: '$75K+ revenue at 30%+ margins',
    metrics: [
      { display: '$75K+', label: 'revenue from the Amazon store' },
      { display: '30%+', label: 'profit margins, from ROI and sourcing analysis' },
    ],
    description: 'Dashboards and analysis used to track sales, inventory, and profitability',
    category: 'Dashboard',
    tags: ['Business Intelligence', 'Analytics'],
    tools: ['Power BI', 'Excel', 'Python'],
    featured: true,
    image: '/austin-portfolio/thumbs/sales-analytics-dashboard.webp',
    links: {
      github: null,
      demo: null,
      caseStudy: true,
    },
    caseStudy: {
      problem:
        'Running an Amazon business requires fast visibility into what is selling, what is stuck, and where profit is coming from.',
      approach:
        'Tracked sales and ROI trends over time and built dashboards to monitor performance. Used analysis to guide pricing and sourcing decisions.',
      results:
        'Generated $75K+ revenue while keeping profit margins above 30%, using ROI, profitability, sourcing and pricing analysis to decide what to buy and when to restock.',
      improvements:
        'Add competitor price tracking and forecasting to better plan inventory buys.',
      techStack: 'Power BI, Excel, Python',
    },
  },

  {
    id: 4,
    slug: 'fed-oil-price-analysis',
    tldr: [
      'Can changes in Fed policy help explain movements in oil prices?',
      'Historical rate and price data with time-series exploration and lag comparisons in Python and Excel.',
      'Documented patterns and possible lag effects to explore with stronger models.',
    ],
    title: 'Fed & Oil Price Analysis (BP Project)',
    shortTitle: 'BP Fed & oil',
    highlight: 'Lag analysis of interest rates against oil prices',
    description: 'Explored how changes in interest rates relate to oil price movements over time',
    category: 'Research',
    tags: ['Economics', 'Time Series'],
    tools: ['Python', 'Excel'],
    featured: true,
    image: '/austin-portfolio/thumbs/fed-oil-price-analysis.webp',
    pdf: 'bp-energy-policy.pdf',
    pdfPoster: 'bp-first-slide.png',
    links: {
      github: null,
      demo: null,
      caseStudy: true,
    },
    caseStudy: {
      problem:
        'Understand whether Fed policy changes can help explain patterns in oil prices.',
      approach:
        'Collected historical rate and price data and ran basic time-series exploration and lag comparisons to look for relationships.',
      results:
        'Documented patterns and potential lag effects that can be explored more deeply with stronger models.',
      improvements:
        'Add clearer model validation and broaden to include other energy products. ',
      techStack: 'Python (pandas), Excel',
    },
  },
];

export const categories = ['All', 'Full-Stack', 'Data Engineering', 'Hardware', 'Developer Tools', 'Research', 'Web', 'Dashboard'];

export const getProjectBySlug = (slug) => {
  return projects.find((p) => p.slug === slug);
};

export const getFeaturedProjects = () => {
  return projects.filter((p) => p.featured);
};

export const getSpotlightProject = () => {
  return projects.find((p) => p.spotlight);
};

export const getProjectsByCategory = (category) => {
  if (category === 'All') return projects;
  return projects.filter((p) => p.category === category);
};
