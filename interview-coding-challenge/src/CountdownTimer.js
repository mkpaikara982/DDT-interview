import React, { useState, useEffect } from 'react';

const CountdownTimer = () => {
  // TODO: Implement countdown timer logic here
  
  //State variables for minutes and seconds input
  const [inputMinutes, setInputMinutes] = useState(0);
  const [inputSeconds, setInputSeconds] = useState(0);
  
  //State variables for timer display (total seconds remaining)
  const [totalSeconds, setTotalSeconds] = useState(0);
  
  //State to track if timer is running
  const [isRunning, setIsRunning] = useState(false);
  
  //Handler to prevent scrolling when input is focused
  const handleInputFocus = () => {
    document.body.style.overflow = 'hidden';
  };
  
  //Handler to allow scrolling when input loses focus
  const handleInputBlur = () => {
    document.body.style.overflow = 'auto';
  };
  
  //useEffect hook to handle countdown logic
  useEffect(() => {
    let interval;
    
    if (isRunning && totalSeconds > 0) {
      // total seconds every 1000ms (1 second)
      interval = setInterval(() => {
        setTotalSeconds(prev => prev - 1);
      }, 1000);
    } else if (totalSeconds === 0 && isRunning) {
      //Stop timer when countdown reaches 0
      setIsRunning(false);
      //Show alert when time is up
      alert('Time is up!');
    }
    
    // Cleanup interval on unmount or dependency change
    return () => clearInterval(interval);
  }, [isRunning, totalSeconds]);
  
  //Convert total seconds to minutes and seconds for display
  const displayMinutes = Math.floor(totalSeconds / 60);
  const displaySeconds = totalSeconds % 60;
  
  //Handler to start the timer
  const handleStart = () => {
    if (totalSeconds > 0) {
      setIsRunning(true);
    }
  };
  
  //Handler to pause the timer
  const handlePause = () => {
    setIsRunning(false);
  };
  
  //Handler to reset the timer
  const handleReset = () => {
    setIsRunning(false);
    setTotalSeconds(0);
  };
  
  //Handler to set initial time from user input
  const handleSetTime = () => {
    if (inputMinutes >= 0 && inputSeconds >= 0 && inputSeconds < 60) {
      const totalSecs = inputMinutes * 60 + inputSeconds;
      setTotalSeconds(totalSecs);
      setIsRunning(false);
    }
  };
  
  return (
    <div style={{ 
      backgroundColor: '#f5f5f5', 
      padding: '40px', 
      borderRadius: '8px',
      margin: '20px 0',
      textAlign: 'center'
    }}>
      <h2>Countdown Timer</h2>
       <p>Implement your countdown timer here</p>
      
      {/*Input section for minutes and seconds */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ marginBottom: '10px' }}>
          <label style={{ marginRight: '10px' }}>Minutes:</label>
          <input 
            type="number" 
            min="0" 
            value={inputMinutes}
            onChange={(e) => setInputMinutes(Math.max(0, parseInt(e.target.value) || 0))}
            disabled={isRunning}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            style={{ padding: '5px', width: '60px' }}
          />
        </div>
        
        <div style={{ marginBottom: '10px' }}>
          <label style={{ marginRight: '10px' }}>Seconds:</label>
          <input 
            type="number" 
            min="0" 
            max="59"
            value={inputSeconds}
            onChange={(e) => setInputSeconds(Math.min(59, Math.max(0, parseInt(e.target.value) || 0)))}
            disabled={isRunning}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            style={{ padding: '5px', width: '60px' }}
          />
        </div>
        
        <button 
          onClick={handleSetTime}
          disabled={isRunning}
          style={{ 
            padding: '8px 16px', 
            marginTop: '10px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: isRunning ? 'not-allowed' : 'pointer'
          }}
        >
          Set Time
        </button>
      </div>
      
      {/*Timer display showing minutes and seconds */}
      <div style={{
        fontSize: '48px',
        fontWeight: 'bold',
        margin: '30px 0',
        fontFamily: 'monospace',
        color: '#333'
      }}>
        {String(displayMinutes).padStart(2, '0')}:{String(displaySeconds).padStart(2, '0')}
      </div>
      
      {/* Control buttons - Start, Pause, Reset */}
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button 
          onClick={handleStart}
          disabled={isRunning}
          style={{ 
            padding: '10px 20px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: isRunning ? 'not-allowed' : 'pointer',
            opacity: isRunning ? 0.5 : 1
          }}
        >
          Start
        </button>
        
        <button 
          onClick={handlePause}
          disabled={!isRunning}
          style={{ 
            padding: '10px 20px',
            backgroundColor: '#ff9800',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: !isRunning ? 'not-allowed' : 'pointer',
            opacity: !isRunning ? 0.5 : 1
          }}
        >
          Stop
        </button>
        
        <button 
          onClick={handleReset}
          style={{ 
            padding: '10px 20px',
            backgroundColor: '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default CountdownTimer;