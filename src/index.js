import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './index.css';
import LandingPage from './pages/landing_page';
import ProjectPage from './pages/project_page';
import GamePage from './pages/game_page';
import ArtPage from './pages/art_page'

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter basename={new URL(process.env.PUBLIC_URL || '/', window.location.origin).pathname}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/projects" element={<ProjectPage />} />
        <Route path="/games" element={<GamePage />} />
        <Route path="/art" element={<ArtPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

