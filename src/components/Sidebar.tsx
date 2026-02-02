import React from 'react';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ isOpen, toggle }: { isOpen: boolean, toggle: () => void }) => {
  const navigate = useNavigate();

  return (
    <>
      {isOpen && (
        <div 
          onClick={toggle}
          style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1001 }}
        />
      )}

      <div style={{
        position: 'fixed',
        top: 0,
        left: isOpen ? 0 : '-280px',
        width: '280px',
        height: '100%',
        backgroundColor: '#14532d',
        color: 'white',
        transition: '0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        zIndex: 1002,
        padding: '25px',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <h2 style={{ fontSize: '20px', borderBottom: '1px solid #ffffff33', paddingBottom: '15px', color: '#4ade80' }}>
          SMART-AGRO මෙනුව
        </h2>
        
        <div style={navLinkStyle} onClick={() => { navigate('/home'); toggle(); }}>🏠 මුල් පිටුව (Home)</div>
        <div style={navLinkStyle} onClick={() => { navigate('/admin'); toggle(); }}>📊 පරිපාලක පුවරුව (Admin)</div>
        
        <div style={{ marginTop: 'auto', borderTop: '1px solid #ffffff33', paddingTop: '20px' }}>
          <p style={{ fontSize: '12px', color: '#dcfce7', marginBottom: '10px' }}>හදිසි උපදෙස් සඳහා:</p>
          
          {/* අහංගම ගොවිජන සේවා මධ්‍යස්ථානයට ඇමතුම් බොත්තම */}
          <a href="tel:0912283251" style={callButtonStyle}>
             📞 අහංගම ගොවි සේවා මධ්‍යස්ථානය
          </a>

          <button 
            onClick={() => { navigate('/'); toggle(); }}
            style={{ 
              width: '100%', padding: '10px', marginTop: '20px', 
              backgroundColor: '#ef4444', color: 'white', border: 'none', 
              borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' 
            }}
          >
            🚪 පිටවන්න (Logout)
          </button>
        </div>
      </div>
    </>
  );
};

const navLinkStyle = {
  padding: '18px 0',
  cursor: 'pointer',
  fontSize: '16px',
  borderBottom: '1px solid #ffffff11',
  transition: 'color 0.2s',
};

const callButtonStyle = {
  display: 'block',
  width: '100%',
  padding: '12px',
  backgroundColor: '#16a34a',
  color: 'white',
  textAlign: 'center' as 'center',
  borderRadius: '8px',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
  boxShadow: '0 4px 6px rgba(0,0,0,0.2)'
};

export default Sidebar;