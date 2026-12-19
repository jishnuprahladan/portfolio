import { Profile, TopBar } from './components/Profile.jsx';
import Tabs from './components/Tabs.jsx';
import Projects from './components/Projects.jsx';
import Apps from './components/Apps.jsx';
import Backend from './components/Backend.jsx';
import { Contact, Experience, Skills } from './components/Sections.jsx';

export default function App() {
  return (
    <>
      <TopBar />
      <Profile />
      <Tabs />
      <div className="wrap">
        <Projects />
        <Apps />
        <Backend />
        <Skills />
        <Experience />
        <Contact />
      </div>
      <footer>© {new Date().getFullYear()} Jishnu Prahladan · Flutter & MERN Developer</footer>
    </>
  );
}
