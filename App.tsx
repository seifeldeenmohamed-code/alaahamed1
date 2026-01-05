import React, { useState } from 'react';
import HomePage from './components/HomePage';
import LibraryPage from './components/LibraryPage';
import RecitationsPage from './components/RecitationsPage';
import VideoPlayer from './components/VideoPlayer';
import BottomNavBar from './components/BottomNavBar';
import { Video } from './types';

export type View = 'home' | 'library' | 'recitations';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  const handleSelectVideo = (video: Video) => {
    setSelectedVideo(video);
  };

  const handleClosePlayer = () => {
    setSelectedVideo(null);
  };

  const renderContent = () => {
    if (selectedVideo) {
      return <VideoPlayer video={selectedVideo} onClose={handleClosePlayer} />;
    }
    switch (currentView) {
      case 'home':
        return <HomePage />;
      case 'library':
        return <LibraryPage onSelectVideo={handleSelectVideo} />;
      case 'recitations':
        return <RecitationsPage onSelectVideo={handleSelectVideo} />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="bg-slate-950 min-h-screen text-slate-200" dir="rtl">
      <div className="absolute top-0 right-0 h-screen w-screen bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.3),rgba(255,255,255,0))] -z-0"></div>
      <main className="pb-24 z-10 relative">
        {renderContent()}
      </main>
      {!selectedVideo && <BottomNavBar currentView={currentView} setCurrentView={setCurrentView} />}
    </div>
  );
};

export default App;
