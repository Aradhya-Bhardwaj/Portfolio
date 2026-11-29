const repo = (name) => `https://github.com/Aradhya-Bhardwaj/${name}`;

// Add internships or jobs here and a "Work" group appears at the top of the timeline.
// Shape: { title, place, period, description, link }  (period and link are optional)
export const experience = [];

// Add your university to `place` when you want it shown.
export const education = [
    {
        title: 'B.Tech, Computer Science',
        place: '4th year',
        description: 'Major in full-stack development, with a minor in DevOps.',
    },
];

export const training = [
    {
        title: 'DSA, Backend & Generative AI',
        place: 'PEP summer batch',
        description:
            'Topic-by-topic problem solving from arrays to graphs, alongside backend fundamentals and generative AI.',
        link: repo('PEP_Summer'),
    },
    {
        title: 'Full-stack final project',
        place: 'Winter PEP',
        description: 'Built FoodDash, a MERN food delivery platform with customer and admin sides.',
        link: repo('FoodDash-FoodDeliveryPlatform'),
    },
    {
        title: 'DevOps: advanced configuration',
        place: 'INT333 coursework',
        description: 'Practicals in infrastructure as code and configuration management with Terraform and Ansible.',
        link: repo('INT333-Devops-Advanced-Configuration-'),
    },
];
