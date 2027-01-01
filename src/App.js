import { ThemeProvider } from "styled-components";
import { useState, useEffect } from "react";
import { darkTheme, lightTheme } from './utils/Themes.js';
import Navbar from "./components/Navbar";
import { curtain } from './utils/curtain';
import './App.css';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import CursorLight from "./components/CursorLight";
import PipelineHero from "./components/PipelineHero";
import Results from "./components/Results";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Publications from "./components/Publications";
import ProjectDetails from "./components/ProjectDetails";
import ErrorBoundary from "./components/shared/ErrorBoundary";
import AIPlayground from "./components/AIPlayground";
import GitHubActivity from "./components/GitHubActivity";
import styled from "styled-components";

const Body = styled.div`
  isolation: isolate;
  background-color: ${({ theme }) => theme.bg};
  background-image:
    radial-gradient(720px 560px at 88% 26%, var(--ambient), transparent),
    radial-gradient(800px 640px at 8% 54%, var(--ambient), transparent),
    radial-gradient(720px 560px at 90% 86%, var(--ambient), transparent);
  color: ${({ theme }) => theme.text_primary};
`;

const SkipLink = styled.a`
  position: absolute;
  top: 8px;
  left: -999px;
  z-index: 200;
  padding: 16px 24px;
  background: ${({ theme }) => theme.text_primary};
  color: ${({ theme }) => theme.bg};

  &:focus {
    left: 24px;
  }
`;

function HomePage({ darkMode, setDarkMode, openModal, setOpenModal }) {
  return (
    <Body>
      <CursorLight />
      <SkipLink href="#content">Skip to content</SkipLink>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main id="content">
        <PipelineHero />
        <Results />
        <Experience />
        <Projects setOpenModal={setOpenModal} />
        <AIPlayground />
        <Publications />
        <Skills />
        <Education />
        <GitHubActivity />
        <Contact />
      </main>
      <Footer />
      {openModal.state && <ProjectDetails openModal={openModal} setOpenModal={setOpenModal} />}
    </Body>
  );
}

const THEME_KEY = 'theme';
const savedTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
};

function App() {
  const [darkMode, setDarkMode] = useState(() => savedTheme() !== 'light');
  const [openModal, setOpenModal] = useState({ state: false, project: null });
  const theme = darkMode ? darkTheme : lightTheme;

  // In-page links ("#experience") would otherwise be read by HashRouter as routes.
  useEffect(() => {
    const onClick = (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = event.target.closest('a[href^="#"]');
      const href = link?.getAttribute('href');
      if (!href || href.startsWith('#/')) return;
      event.preventDefault();
      const label = link.dataset.curtain;
      const go = () => {
        const target = document.getElementById(href.slice(1));
        if (!target) return;
        target.scrollIntoView(label ? { behavior: 'instant' } : undefined);
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      };
      const target = document.getElementById(href.slice(1));
      const isHere = target && Math.abs(target.getBoundingClientRect().top - 64) < 8;
      if (target && label && !isHere) curtain(label, go);
      else if (target) go();
      else {
        window.location.hash = '#/';
        setTimeout(go, 100);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    document.body.style.backgroundColor = theme.bg;
    document.documentElement.style.backgroundColor = theme.bg;
    const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ');
    const root = document.documentElement.style;
    root.setProperty('--ink', theme.text_primary);
    root.setProperty('--page', theme.bg);
    root.setProperty('--accent', theme.accent);
    root.setProperty('--accent-rgb', rgb(theme.accent));
    root.setProperty('--line', `rgba(${rgb(theme.text_primary)}, 0.12)`);
    root.setProperty('--line-strong', `rgba(${rgb(theme.text_primary)}, 0.28)`);
    root.setProperty('--field', `rgba(${rgb(theme.text_primary)}, 0.48)`);
    root.setProperty('--glass', `rgba(${rgb(darkMode ? theme.raised : theme.bg)}, ${darkMode ? 0.4 : 0.72})`);
    // The bar is less clear than the panel: white buttons scroll under its text.
    root.setProperty('--glass-bar', `rgba(${rgb(darkMode ? theme.card : theme.bg)}, 0.84)`);
    root.setProperty('--glass-edge', `rgba(${rgb(theme.text_primary)}, ${darkMode ? 0.08 : 0})`);
    root.setProperty('--ambient', `rgba(${rgb(theme.text_primary)}, ${darkMode ? 0.07 : 0.04})`);
    root.setProperty('--cursor-light', `rgba(${rgb(theme.text_primary)}, ${darkMode ? 0.1 : 0.06})`);
    root.setProperty('--on-accent', theme.onAccent);
    root.setProperty('--highlight', theme.highlight);
    root.colorScheme = darkMode ? 'dark' : 'light';
    try {
      localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Private windows can refuse storage; the theme still works for this visit.
    }
  }, [theme, darkMode]);

  return (
    <ThemeProvider theme={theme}>
      <ErrorBoundary>
        <Router>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  darkMode={darkMode}
                  setDarkMode={setDarkMode}
                  openModal={openModal}
                  setOpenModal={setOpenModal}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </ErrorBoundary>
    </ThemeProvider>
  );
}

export default App;
