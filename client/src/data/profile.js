export const profile = {
    firstName: 'Aradhya',
    lastName: 'Bhardwaj',
    role: 'Full-stack developer · DevOps minor',
    status: '4th-year B.Tech Computer Science',
    github: 'https://github.com/Aradhya-Bhardwaj',
    linkedin: 'https://www.linkedin.com/in/aradhya-bhardwaj-97331129a/',
    // Add a public email address here to show it in Contact and the footer.
    email: '',
    // Put a PDF in client/public and set this to '/your-file.pdf' to show the résumé buttons.
    resume: '',
};

export const sections = [
    { id: 'home', label: 'Home' },
    { id: 'story', label: 'Story' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
];

/** The four layers of the stack. Shared by the hero model and the project filter. */
export const layers = [
    { id: 'interface', name: 'Interface', tools: ['React', 'JavaScript', 'Tailwind CSS', 'Vite'] },
    { id: 'server', name: 'Server', tools: ['Node.js', 'Express', 'Django', 'Laravel'] },
    { id: 'data', name: 'Data', tools: ['MongoDB', 'MySQL', 'SQL.js'] },
    { id: 'delivery', name: 'Delivery', tools: ['Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'AWS'] },
];
