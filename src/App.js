import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/home/HomePage";
import BlueprintsPage from "./pages/blueprints/BlueprintsPage";
import BlueprintDetailPage from "./pages/blueprint/BlueprintDetailPage";
import ScanPage from "./pages/scan/ScanPage";
import GalleryPage from "./pages/gallery/GalleryPage";
import GalleryPostPage from "./pages/gallery-post/GalleryPostPage";
import NewGalleryPostPage from "./pages/gallery/NewGalleryPostPage";
import AuthPage from "./pages/auth/AuthPage";
import ProfilePage from "./pages/profile/ProfilePage";
import SettingsPage from "./pages/settings/SettingsPage";
import NavBar from "./components/layout/NavBar";
import AppShell from "./components/layout/AppShell";

function App() {
  return (
    <AppShell>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blueprints" element={<BlueprintsPage />} />
        <Route path="/blueprint/:id" element={<BlueprintDetailPage />} />
        <Route path="/scan" element={<ScanPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/gallery/new" element={<NewGalleryPostPage />} />
        <Route path="/gallery/:id" element={<GalleryPostPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}

export default App;
