import './style.css';

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Hero from './components/hero/Hero.js';
import { LenisProvider } from './lenis/LenisProvider.js';
import GalaxyBackground from './components/background/GalaxyBackground.js';
import { Navbar } from './components/layout/Navbar/Navbar.js';
import { About } from './components/about/About.js';
import { SkillsSection } from './components/sections/SkillsSection.js';
import { ProjectsSection } from './components/sections/ProjectsSection.js';
import { ContactSection } from './components/sections/ContactSection.js';
import { Footer } from './components/Footer.js';
import { ProjectDetails } from './pages/ProjectDetails.js';

const rootEl = document.getElementById('app');

if (rootEl) {
  ReactDOM.createRoot(rootEl).render(
    React.createElement(
      React.StrictMode,
      null,
      React.createElement(
        BrowserRouter,
        null,
        React.createElement(
          LenisProvider,
          null,
          React.createElement(GalaxyBackground, null),
          React.createElement(Navbar, null),
          React.createElement(
            Routes,
            null,
            React.createElement(
              Route,
              {
                path: '/',
                element: React.createElement(
                  React.Fragment,
                  null,
                  React.createElement(Hero, null),
                  React.createElement(About, null),
                  React.createElement(SkillsSection, null),
                  React.createElement(ProjectsSection, null),
                  React.createElement(ContactSection, null),
                  React.createElement(Footer, null),
                ),
              },
              undefined,
            ),
            React.createElement(Route, {
              path: '/project/:id',
              element: React.createElement(ProjectDetails, null),
            }),
          ),
        ),
      ),
    ),
  );
}
