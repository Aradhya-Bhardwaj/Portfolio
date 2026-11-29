// `used` lists project ids (see projects.js) or coursework ids (below) that show the skill in use.
export const skillGroups = [
    {
        name: 'Interface',
        tag: 'Major',
        note: 'What people see and touch',
        skills: [
            { name: 'React', used: ['vittaflow', 'studyhive', 'meditrack', 'skillbridge', 'fooddash', 'movies'] },
            { name: 'JavaScript', used: ['meditrack', 'fooddash', 'chatbot', 'energy'] },
            { name: 'HTML', used: ['dropwatch', 'chatbot', 'energy'] },
            { name: 'CSS', used: ['meditrack', 'chatbot'] },
            { name: 'Tailwind CSS', used: ['vittaflow', 'skillbridge', 'fooddash', 'energy'] },
            { name: 'Vite', used: ['vittaflow', 'studyhive', 'meditrack', 'movies'] },
        ],
    },
    {
        name: 'Server',
        tag: 'Major',
        note: 'APIs, auth and business logic',
        skills: [
            { name: 'Node.js', used: ['vittaflow', 'meditrack', 'fooddash', 'cloud', 'matrix'] },
            { name: 'Express', used: ['vittaflow', 'meditrack', 'fooddash', 'cloud'] },
            { name: 'Django', used: ['dropwatch'] },
            { name: 'Laravel', used: ['skillbridge'] },
        ],
    },
    {
        name: 'Data',
        tag: 'Major',
        note: 'Where state lives',
        skills: [
            { name: 'MongoDB', used: ['meditrack', 'fooddash'] },
            { name: 'MySQL', used: ['skillbridge'] },
            { name: 'SQL.js', used: ['studyhive'] },
        ],
    },
    {
        name: 'Delivery',
        tag: 'Minor',
        note: 'Shipping it and keeping it up',
        skills: [
            { name: 'Docker', used: ['studyhive', 'cloud'] },
            { name: 'Kubernetes', used: ['studyhive'] },
            { name: 'Jenkins', used: ['studyhive'] },
            { name: 'GitHub Actions', used: ['cloud', 'matrix'] },
            { name: 'Terraform', used: ['studyhive', 'devops'] },
            { name: 'Ansible', used: ['devops'] },
            { name: 'AWS', used: ['studyhive', 'cloud'] },
            { name: 'Nginx', used: ['studyhive'] },
            { name: 'Prometheus', used: ['studyhive'] },
            { name: 'Grafana', used: ['studyhive'] },
        ],
    },
    {
        name: 'Design',
        note: 'Screens and layouts',
        // Add project ids to `used` once the Figma work has a public link.
        skills: [{ name: 'Figma', used: [], note: 'Two design projects.' }],
    },
    {
        name: 'Foundations',
        note: 'Languages and AI',
        skills: [
            { name: 'Python', used: ['dropwatch'] },
            { name: 'C++', used: ['pep'] },
            { name: 'PHP', used: ['skillbridge'] },
            { name: 'LangGraph.js', used: ['vittaflow'] },
        ],
    },
];

export const coursework = [
    {
        id: 'devops',
        title: 'DevOps coursework (INT333)',
        github: 'https://github.com/Aradhya-Bhardwaj/INT333-Devops-Advanced-Configuration-',
    },
    { id: 'pep', title: 'PEP summer training', github: 'https://github.com/Aradhya-Bhardwaj/PEP_Summer' },
];
