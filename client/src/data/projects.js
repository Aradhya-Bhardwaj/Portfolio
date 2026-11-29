// Every entry below is taken from a public repository on github.com/Aradhya-Bhardwaj.
// Add `demo: 'https://…'` to a project to show a live demo link.
const repo = (name) => `https://github.com/Aradhya-Bhardwaj/${name}`;

export const featured = [
    {
        id: 'vittaflow',
        title: 'VittaFlow',
        kind: 'AI investment research agent',
        summary:
            'A multi-agent research dashboard that searches the web in real time, compiles a 17-section company report and lets you question it in a chat.',
        points: [
            'Four-stage agent pipeline orchestrated with LangGraph.js',
            'Email OTP sign-up and a mock mode that works without API keys',
        ],
        stack: ['React', 'Express', 'LangGraph.js', 'Gemini', 'Tavily', 'Tailwind CSS'],
        layers: ['interface', 'server'],
        github: repo('vittaFlow'),
    },
    {
        id: 'meditrack',
        title: 'MediTrack',
        kind: 'Medical appointment platform',
        summary:
            'A MERN application where patients book appointments and doctors manage their schedules, each from a dashboard of their own.',
        points: [
            'Role-based access for patients and doctors',
            'JWT authentication with Google OAuth through Passport.js',
        ],
        stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Passport.js', 'JWT'],
        layers: ['interface', 'server', 'data'],
        github: repo('MediTrack-MernStackProject'),
    },
    {
        id: 'studyhive',
        title: 'StudyHive',
        kind: 'Academic portal with a DevSecOps pipeline',
        summary:
            'A computer science study portal with visual simulators, shipped by an automated pipeline onto a Kubernetes cluster on AWS.',
        points: [
            'Jenkins audits, builds, scans with Trivy and rolls out each push',
            'Terraform-provisioned infrastructure, observed with Prometheus and Grafana',
        ],
        stack: ['React', 'SQL.js', 'Docker', 'Jenkins', 'K3s', 'Terraform', 'AWS EC2'],
        layers: ['interface', 'data', 'delivery'],
        github: repo('Study_Hive'),
    },
    {
        id: 'dropwatch',
        title: 'DropWatch',
        kind: 'School dropout analysis',
        summary:
            'Shows where and why students leave school, then turns the worst-affected groups into scheme recommendations whose effect is measured the following year.',
        points: [
            'Analysis by school, area, gender, social category, class and age',
            'Role-scoped access, validated CSV import and 47 tests',
        ],
        stack: ['Python', 'Django', 'Django ORM', 'Django Templates'],
        layers: ['server', 'data'],
        github: repo('DropWatch'),
    },
];

export const others = [
    {
        id: 'fooddash',
        title: 'FoodDash',
        summary: 'Food ordering with a cart, order history and an admin dashboard.',
        stack: ['React', 'Express', 'MongoDB', 'JWT'],
        layers: ['interface', 'server', 'data'],
        github: repo('FoodDash-FoodDeliveryPlatform'),
    },
    {
        id: 'skillbridge',
        title: 'SkillBridge',
        summary: 'Courses, enrolments, job listings and applications behind a Laravel API.',
        stack: ['React', 'Laravel', 'MySQL'],
        layers: ['interface', 'server', 'data'],
        github: repo('Skill-Bridge'),
    },
    {
        id: 'cloud',
        title: 'Containerized Cloud Deployment',
        summary: 'A two-container app built by GitHub Actions and deployed to AWS EC2.',
        stack: ['Docker', 'GitHub Actions', 'AWS EC2', 'Express'],
        layers: ['interface', 'server', 'delivery'],
        github: repo('containerized-cloud-deployment'),
    },
];

// Not listed in Projects. Kept so the Skills section can link to them as evidence.
// Move an entry into `others` to show it again.
export const archive = [
    {
        id: 'chatbot',
        title: 'AI-Chatbot',
        summary: 'A style assistant concept for outfit and makeup suggestions by occasion and features.',
        stack: ['HTML', 'CSS', 'JavaScript'],
        layers: ['interface'],
        github: repo('AI-Chatbot'),
    },
    {
        id: 'energy',
        title: 'Renewable Energy Tracker',
        summary: 'Dashboards and project listings that track renewable energy usage.',
        stack: ['HTML', 'Tailwind CSS', 'JavaScript'],
        layers: ['interface'],
        github: repo('Full_stack_project'),
    },
    {
        id: 'movies',
        title: 'Movie Ticket Booking',
        summary: 'A beginner-level booking flow with basic authentication and page navigation.',
        stack: ['React', 'Vite'],
        layers: ['interface'],
        github: repo('MovieTicketBooking-website'),
    },
    {
        id: 'matrix',
        title: 'Node Matrix',
        summary: 'GitHub Actions matrix testing across Node.js 16, 18 and 20.',
        stack: ['Node.js', 'GitHub Actions'],
        layers: ['delivery'],
        github: repo('node-matrix'),
    },
];

export const allProjects = [...featured, ...others];
