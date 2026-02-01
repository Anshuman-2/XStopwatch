
import React, { useState, useRef, useEffect } from 'react';

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

const Stopwatch = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const handleStartStop = () => {
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <div style={{ margin: '40px' }}>
      <h1 style={{ fontSize: '4rem', fontWeight: 'bold' }}>Stopwatch</h1>
      <div style={{ fontSize: '2rem', marginTop: '20px' }}>
        Time: {formatTime(seconds)}
      </div>
      <div style={{ marginTop: '40px' }}>
        <button onClick={handleStartStop} style={{ fontSize: '1.5rem', marginRight: '8px' }}>
          {isRunning ? 'Stop' : 'Start'}
        </button>
        <button onClick={handleReset} style={{ fontSize: '1.5rem' }}>
          Reset
        </button>
      </div>
    </div>
  );
};

function App() {
  return <Stopwatch />;
}

export default App;
