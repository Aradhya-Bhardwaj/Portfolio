import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
    // Shared so the hero's stack model can pre-filter the projects.
    const [filter, setFilter] = useState('all');
    // Counts presses of the hero's play button.
    const [playRequest, setPlayRequest] = useState(0);

    return (
        <>
            <a href="#main" className="skip-link">Skip to content</a>
            <Navbar />
            <main id="main" tabIndex={-1}>
                <Hero onExplore={setFilter} onPlay={() => setPlayRequest((n) => n + 1)} />
                <Story playRequest={playRequest} />
                <Skills />
                <Projects filter={filter} onFilter={setFilter} />
                <Journey />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
