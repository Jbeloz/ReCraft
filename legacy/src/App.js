
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Home from './pages/home/home';
import Projects from './pages/blueprints/blueprints';
import Blueprint from './pages/blueprint/blueprint';
import Scan from './pages/scan/scan';
import Gallery from './pages/gallery/gallery';
import GalleryPost from './pages/gallery-post/gallery-post';
import Auth from './pages/auth/auth';
import Profile from './pages/profile/profile';
import Settings from './pages/settings/settings';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blueprints" element={<Projects />} />
            <Route path="/blueprint/:id" element={<Blueprint />} />
            <Route path="/scan" element={<Scan />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/gallery/:id" element={<GalleryPost />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;

