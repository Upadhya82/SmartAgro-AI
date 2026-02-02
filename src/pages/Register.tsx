import React from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();

  return (
    <div style={{ 
      maxWidth: '450px', 
      margin: '50px auto', 
      padding: '30px', 
      backgroundColor: 'white', 
      borderRadius: '20px', 
      boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
      textAlign: 'center'
    }}>
      <h2 style={{ color: '#16a34a', marginBottom: '10px' }}>අලුත් ගොවි ලියාපදිංචිය</h2>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '20px' }}>ඔබේ තොරතුරු ඇතුළත් කර පද්ධතියට එක්වන්න</p>
      
      <input type="text" placeholder="සම්පූර්ණ නම" style={inputStyle} />
      <input type="text" placeholder="ලිපිනය (ගාල්ල/අහංගම...)" style={inputStyle} />
      <input type="text" placeholder="දුරකථන අංකය" style={inputStyle} />
      <input type="text" placeholder="කුඹුරේ නම සහ ප්‍රමාණය (අක්කර)" style={inputStyle} />
      <input type="password" placeholder="නව මුරපදයක්" style={inputStyle} />
      
      <button 
        onClick={() => navigate('/')}
        style={{ 
          width: '100%', 
          padding: '12px', 
          backgroundColor: '#16a34a', 
          color: 'white', 
          border: 'none', 
          borderRadius: '8px', 
          fontWeight: 'bold',
          cursor: 'pointer',
          marginTop: '10px'
        }}
      >
        ලියාපදිංචි වන්න
      </button>

      <p style={{ marginTop: '20px', fontSize: '13px' }}>
        දැනටමත් ගිණුමක් තිබේද? <span onClick={() => navigate('/')} style={{ color: '#16a34a', cursor: 'pointer', fontWeight: 'bold' }}>ඇතුළු වන්න</span>
      </p>
    </div>
  );
};

// Input fields සඳහා පොදු Style එකක්
const inputStyle = {
  width: '100%',
  padding: '12px',
  marginBottom: '15px',
  borderRadius: '8px',
  border: '1px solid #ddd',
  boxSizing: 'border-box' as 'border-box'
};

export default Register;