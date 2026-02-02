import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    // සැබෑ පද්ධතියකදී මෙහිදී මුරපද පරීක්ෂා කිරීම සිදු කරයි.
    // දැනට අපි කෙලින්ම Home පිටුවට යමු.
    navigate('/home');
  };

  return (
    <div style={{ maxWidth: '400px', margin: '100px auto', padding: '30px', backgroundColor: 'white', borderRadius: '20px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', textAlign: 'center' }}>
      <h2 style={{ color: '#16a34a' }}>ගොවි පිවිසුම</h2>
      <input type="text" placeholder="පරිශීලක නාමය" style={{ width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '8px', border: '1px solid #ddd' }} />
      <input type="password" placeholder="මුරපදය" style={{ width: '100%', padding: '12px', marginBottom: '20px', borderRadius: '8px', border: '1px solid #ddd' }} />
      
      <button 
        onClick={handleLogin}
        style={{ width: '100%', padding: '12px', backgroundColor: '#16a34a', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
      >
        ඇතුළු වන්න
      </button>
      <p style={{ marginTop: '20px', fontSize: '13px' }}>
        ගිණුමක් නොමැතිද?{' '}
        <span 
          onClick={() => navigate('/register')} 
          style={{ color: '#16a34a', cursor: 'pointer', fontWeight: 'bold' }}
        >
          ලියාපදිංචි වන්න
        </span>
      </p>

      <button 
        onClick={() => navigate('/admin')}
        style={{ marginTop: '10px', background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontSize: '12px', textDecoration: 'underline' }}
      >
        පරිපාලක පිවිසුම (Admin Login)
      </button>
    </div>
  );
};

export default Login;