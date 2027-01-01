// Stack Data
// Built from what each project and role actually used (read from the repos and project pages), not from the
// resume's skill list. `where` points at a project slug, an experience shortName ("exp:HPE") or "site" (this
// portfolio). `team: true` marks work done as part of a team.
import { projects } from './projects';

export const stack = [
  {
    discipline: 'Data engineering',
    tools: [
      { name: 'Kafka', uses: [{ where: 'interdomain', did: 'Event bus for live route updates, keyed by peer ASN' }] },
      { name: 'Spark Structured Streaming', uses: [{ where: 'interdomain', did: 'Sliding windows that flagged route instability in the first version' }] },
      { name: 'PostgreSQL', uses: [{ where: 'interdomain', did: 'Stores events and time-partitioned route data, and pushes new events to the API' }] },
      { name: 'Batch ingestion & pre-aggregation', uses: [{ where: 'interdomain', did: 'Cleared a 19.6M-message backlog; dashboard queries went from 13–27 s to 44–62 ms' }] },
      { name: 'SQL', uses: [{ where: 'interdomain', did: 'Analytics queries for active ASNs, update volume and withdrawals' }] },
      { name: 'Docker Compose', uses: [{ where: 'interdomain', did: 'Runs the whole system with one command' }] },
      { name: 'Power Query + SharePoint', uses: [{ where: 'exp:HPE', did: 'Automated pipeline that consolidates Workday exports for reporting' }] },
      {
        name: 'pandas',
        uses: [
          { where: 'casequest-2026', did: 'Cleaning pipeline with logged rules and 39 integrity checks', team: true },
          { where: 'exp:Bloomberg Decoded: Data', did: 'Traced anomalies in a 50,000+ record trading dataset' },
        ],
      },
    ],
  },
  {
    discipline: 'Machine learning',
    tools: [
      {
        name: 'PyTorch',
        uses: [
          { where: 'mnist-digit-recognition', did: 'Neural network digit classifier, ~96–98% test accuracy' },
          { where: 'project-talon', did: 'Part detector (mAP50-95 0.68), fault classifier and U-Net segmentation masks for power-line footage', team: true },
        ],
      },
      { name: 'YOLO', uses: [{ where: 'project-talon', did: '17-class power-line hardware detector, mAP50-95 0.68 on the InsPLAD test set', team: true }] },
      { name: 'U-Net', uses: [{ where: 'project-talon', did: 'Segmentation masks for cable, tower, vegetation and flood (mIoU 0.72 to 0.81)', team: true }] },
      { name: 'OpenCV', uses: [{ where: 'project-talon', did: 'Video decoding, frame-quality gate and detection overlays', team: true }] },
      { name: 'NumPy', uses: [{ where: 'casequest-2026', did: 'Logistic regression written from scratch (Newton’s method, ridge)', team: true }] },
      { name: 'Decision trees & random forests', uses: [{ where: 'exp:CMU Tepper Summit', did: 'Customer churn prediction models in Python' }] },
      { name: 'scikit-learn + XGBoost', uses: [{ where: 'exp:HPE', did: 'Forecasting pipeline that backtests 8 statistical and ML models across 14 fiscal quarters' }] },
      { name: 'Model routing', uses: [{ where: 'ai-efficiency-modeling', did: 'Sent simple requests to lightweight models: ~70% less modeled energy' }] },
    ],
  },
  {
    discipline: 'Backend & APIs',
    tools: [
      { name: 'FastAPI', uses: [{ where: 'interdomain', did: 'Public event feed over REST, WebSocket and SSE' }] },
      { name: 'Python WebSockets', uses: [{ where: 'interdomain', did: 'Live client for the RIPE RIS feed' }] },
      { name: 'Cloudflare Workers AI', uses: [{ where: 'site', did: 'Hosts Ask Austin’s model behind a fact-checked endpoint' }] },
      { name: 'TypeScript + Redis', uses: [{ where: 'casequest-2026', did: 'Dispatch API on Vercel with compare-and-swap state', team: true }] },
    ],
  },
  {
    discipline: 'Cloud',
    tools: [
      { name: 'AWS Lambda + DynamoDB', uses: [{ where: 'marketstreet', did: 'Checks every order against nine business rules and saves it in one transaction', team: true }] },
      { name: 'API Gateway + Cognito', uses: [{ where: 'marketstreet', did: 'Sign-in checks in front of the trading backend', team: true }] },
    ],
  },
  {
    discipline: 'Hardware & firmware',
    tools: [
      { name: 'C++ on ESP32', uses: [{ where: 'esp-hole', did: 'DNS server, blocklist filter and dashboard API on one chip' }, { where: 'talon-dock', did: 'Roof servo control that remembers its position' }] },
      { name: 'CAD in Python', uses: [{ where: 'talon-dock', did: 'Printable drone dock generated from one script' }, { where: 'esp-hole', did: 'Snap-fit case' }] },
    ],
  },
  {
    discipline: 'Frontend & 3D',
    tools: [
      {
        name: 'React',
        uses: [
          { where: 'site', did: 'This portfolio' },
          { where: 'interdomain', did: 'Live routing dashboard' },
        ],
      },
      {
        name: 'Three.js / React Three Fiber',
        uses: [
          { where: 'site', did: '3D experience chart, company models and project thumbnails' },
          { where: 'project-talon', did: '3D drone, street and scan shots in the launch film (the TALON Twin itself was a teammate’s)', team: true },
        ],
      },
      { name: 'Recharts', uses: [{ where: 'interdomain', did: 'Route activity charts' }] },
      { name: 'React Native / Expo', uses: [{ where: 'casequest-2026', did: 'Field engineer phone app', team: true }] },
      { name: 'HTML Canvas', uses: [{ where: 'casequest-2026', did: 'Hand-built 3D site map and charts, no 3D library', team: true }] },
      { name: 'Vite + Tailwind CSS', uses: [{ where: 'site', did: 'Build and styling for this portfolio' }] },
    ],
  },
  {
    discipline: 'Analytics & BI',
    tools: [
      {
        name: 'Power BI + DAX',
        uses: [
          { where: 'exp:HPE', did: 'Single source of truth for pay guidelines, salary ranges and equity budgets' },
          { where: 'sales-analytics-dashboard', did: 'Sales and ROI dashboards that guided pricing and sourcing' },
        ],
      },
      { name: 'Tableau', uses: [{ where: 'exp:CMU Tepper Summit', did: 'Dashboards on U.S. criminal justice data' }] },
      {
        name: 'Excel',
        uses: [
          { where: 'exp:USI Insurance', did: 'Cost-trend and benchmarking analysis on $1M+ in healthcare claims' },
          { where: 'fed-oil-price-analysis', did: 'Lag comparisons of interest rates and oil prices' },
        ],
      },
      { name: 'Matplotlib', uses: [{ where: 'exp:Bloomberg Decoded: Data', did: 'Visualizing anomalies in trading data' }] },
    ],
  },
  {
    discipline: 'Testing & practice',
    tools: [
      {
        name: 'Git & GitHub',
        uses: [
          { where: 'exp:HPE', did: 'Version control for the BI model and its documentation' },
          { where: 'site', did: 'Every change deployed by GitHub Actions' },
        ],
      },
      { name: 'pytest', uses: [{ where: 'interdomain', did: 'Tests that build fake outages and check what the detector reports' }] },
      { name: 'Vitest', uses: [{ where: 'casequest-2026', did: 'Tests for the dispatch API', team: true }] },
    ],
  },
];

// On the resume but not shown in a project on this site yet.
export const resumeOnly = ['Java', 'R', 'Linux', 'Agile', 'SLURM/HPC'];

// Turns a `where` key into a label and a link for the page.
export const resolveWhere = (where) => {
  if (where === 'site') return { label: 'This site', to: '/' };
  if (where.startsWith('exp:')) return { label: where.slice(4), to: '/experience' };
  const project = projects.find((p) => p.slug === where);
  return { label: project?.shortTitle ?? where, to: `/projects/${where}` };
};
