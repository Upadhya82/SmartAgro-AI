import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Home from './pages/Home'; // මීළඟ පියවරේදී අපි Home.tsx සාදමු
import Register from './pages/Register';
import Admin from './pages/Admin';

function App() {
  return (
    <Router>
      <Routes>
        {/* ඇප් එක පටන් ගන්නා විටම පෙන්වන පිටුව - Login */}
        <Route path="/" element={<Login />} />
        
        {/* අනෙකුත් පිටු */}
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/admin" element={<Admin />} />

        {/* වැරදි URL එකක් ගැසූ විට Login වෙත යොමු කිරීම */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;