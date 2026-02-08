import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Settings from './pages/Settings';
import SupportChat from './pages/SupportChat';
import Subscription from './pages/Subscription';
import FilterPreview from './pages/FilterPreview';
import ProLanding from './pages/ProLanding';
import Comparison from './pages/Comparison';
import FAQ from './pages/FAQ';
import PhotoEditor from './pages/PhotoEditor';
import Camera from './pages/Camera';
import Share from './pages/Share';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-8">AI Photo Editor Screens</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl">
        <Link to="/settings" className="p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition block text-center border border-gray-700">
            <span className="block font-bold mb-1">Settings</span>
            <span className="text-xs text-gray-400">Screen 1</span>
        </Link>
        <Link to="/chat" className="p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition block text-center border border-gray-700">
            <span className="block font-bold mb-1">Support Chat</span>
            <span className="text-xs text-gray-400">Screen 2</span>
        </Link>
        <Link to="/subscription" className="p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition block text-center border border-gray-700">
            <span className="block font-bold mb-1">Manage Subscription</span>
            <span className="text-xs text-gray-400">Screen 3</span>
        </Link>
        <Link to="/filter-preview" className="p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition block text-center border border-gray-700">
            <span className="block font-bold mb-1">Filter Preview</span>
            <span className="text-xs text-gray-400">Screen 4</span>
        </Link>
        <Link to="/pro" className="p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition block text-center border border-gray-700">
            <span className="block font-bold mb-1">Pro Landing</span>
            <span className="text-xs text-gray-400">Screen 5</span>
        </Link>
        <Link to="/compare" className="p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition block text-center border border-gray-700">
            <span className="block font-bold mb-1">Comparison</span>
            <span className="text-xs text-gray-400">Screen 6</span>
        </Link>
        <Link to="/faq" className="p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition block text-center border border-gray-700">
            <span className="block font-bold mb-1">FAQ</span>
            <span className="text-xs text-gray-400">Screen 7</span>
        </Link>
        <Link to="/editor" className="p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition block text-center border border-gray-700">
            <span className="block font-bold mb-1">Photo Editor</span>
            <span className="text-xs text-gray-400">Screen 8</span>
        </Link>
        <Link to="/camera" className="p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition block text-center border border-gray-700">
            <span className="block font-bold mb-1">Camera</span>
            <span className="text-xs text-gray-400">Screen 9</span>
        </Link>
        <Link to="/share" className="p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition block text-center border border-gray-700">
            <span className="block font-bold mb-1">Share</span>
            <span className="text-xs text-gray-400">Screen 10</span>
        </Link>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/chat" element={<SupportChat />} />
        <Route path="/subscription" element={<Subscription />} />
        <Route path="/filter-preview" element={<FilterPreview />} />
        <Route path="/pro" element={<ProLanding />} />
        <Route path="/compare" element={<Comparison />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/editor" element={<PhotoEditor />} />
        <Route path="/camera" element={<Camera />} />
        <Route path="/share" element={<Share />} />
      </Routes>
    </Router>
  );
}

export default App;
