import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

const key = `water-${new Date().toLocaleDateString('en-CA')}`;

function App() {
  const [glasses, setGlasses] = useState(Number(localStorage.getItem(key)) || 0);
  const change = (n) => {
    const next = Math.max(0, glasses + n);
    setGlasses(next);
    localStorage.setItem(key, next);
  };
  return (
    <main style={{ textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1>{glasses} glasses today</h1>
      <button onClick={() => change(1)}>Add glass</button>{' '}
      <button onClick={() => change(-1)}>Undo</button>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
