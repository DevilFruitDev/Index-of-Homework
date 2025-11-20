/**
 * Demo Application
 * Shows both sidebar and top navigation modes
 */

import React, { useState } from 'react';
import { InteractiveIndex } from './components/InteractiveIndex';
// import { InteractiveIndexCSS } from './components/InteractiveIndexCSS'; // CSS Modules version
import MockContent from './components/MockContent';

function App() {
  const [mode, setMode] = useState<'sidebar' | 'top'>('sidebar');
  const [useCSS, setUseCSS] = useState(false);

  return (
    <div className="app min-h-screen bg-gray-50">
      {/* Mode Toggle Controls */}
      <div className="fixed top-4 right-4 z-50 bg-white shadow-lg rounded-lg p-4 space-y-3">
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-2">Display Mode:</p>
          <div className="flex gap-2">
            <button
              onClick={() => setMode('sidebar')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                mode === 'sidebar'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Sidebar
            </button>
            <button
              onClick={() => setMode('top')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                mode === 'top'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Top Nav
            </button>
          </div>
        </div>

        <div>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={useCSS}
              onChange={(e) => setUseCSS(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Use CSS Modules</span>
          </label>
        </div>
      </div>

      {/* Table of Contents */}
      <InteractiveIndex
        mode={mode}
        collapseAll={true}
        enableSearch={true}
      />

      {/* Main Content Area */}
      <main className={mode === 'sidebar' ? 'ml-80' : 'mt-0'}>
        <div className="max-w-7xl mx-auto">
          <MockContent />
        </div>
      </main>
    </div>
  );
}

export default App;
