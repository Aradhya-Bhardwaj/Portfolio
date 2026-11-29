// The story told on scroll. Chapter order matches the scenes in StoryScene.jsx (data-ch 0 to 5).
// Words wrapped in *asterisks* are set in the accent serif.
const repo = (name) => `https://github.com/Aradhya-Bhardwaj/${name}`;

export const chapters = [
    {
        title: 'A *question*',
        text: 'It started with simple curiosity: how do websites actually work?',
        tags: [],
    },
    {
        title: 'First *pages*',
        text: 'So I dived into HTML, CSS and JavaScript. Structure first, then colour, then movement.',
        tags: ['HTML', 'CSS', 'JavaScript'],
    },
    {
        title: 'The full *stack*',
        text: 'Then React in front, Node and Express behind, and a database to remember things. Full stack became my major.',
        tags: ['React', 'Node.js', 'Express', 'MongoDB'],
        link: { label: 'See MediTrack', href: repo('MediTrack-MernStackProject') },
    },
    {
        title: 'Ship *it*',
        text: 'Building is half the job. With DevOps, my minor, I box an app up, check it and send it to the cloud.',
        tags: ['Jenkins', 'Docker', 'Kubernetes', 'AWS'],
        link: { label: 'See the StudyHive pipeline', href: repo('Study_Hive') },
    },
    {
        title: 'Make it *feel* right',
        text: 'I also like deciding how things should look. I design in Figma, with two design projects so far.',
        tags: ['Figma', 'UI design'],
    },
    {
        title: 'Next *chapter*',
        text: 'Today I am in my 4th year of B.Tech Computer Science, looking for a full-stack role. Off the clock: hackathons, new tech and gaming.',
        tags: ['Open to work'],
        finale: true,
    },
];
