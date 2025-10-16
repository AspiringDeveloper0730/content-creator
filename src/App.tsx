import React from 'react';
import Calendar from './components/Calendar';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            Content Calendar
          </h1>
          <p className="text-gray-600 mt-1">
            Plan your social media posts for Twitter and YouTube
          </p>
        </div>
      </header>
      
      <main className="py-8">
        <Calendar />
      </main>
    </div>
  );
}

export default App;
