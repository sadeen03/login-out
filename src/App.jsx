import React, { useState } from 'react';
function LoginButton({ isLoggedIn, onClick }) {
  return (
    <button onClick={onClick}>
      {isLoggedIn ? 'Logout' : 'Login'}
    </button>
  );
}

function App() {

  const [status, setStatus] = useState('initial');

  const handleToggle = () => {
    if (status === 'initial' || status === 'out') {
      setStatus('in'); 
    } else {
      setStatus('out'); 
    }
  };

  const getTextColor = () => {
    if (status === 'initial') return 'black'; 
    return status === 'in' ? 'green' : 'red';
  };

  return (
    <div style={{
      fontFamily: 'system-ui, sans-serif',
      textAlign: 'center',
      marginTop: '50px',
    }}>
      {}
      <h1 style={{ color: getTextColor() }}>
        Welcome to the website
      </h1>

      <LoginButton 
        isLoggedIn={status === 'in'} 
        onClick={handleToggle} 
      />
    </div>
  );
}

export default App;