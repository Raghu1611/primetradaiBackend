import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, Home, LayoutDashboard, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAdmin } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="nav">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none' }}>
           <h1 className="logo">TaskMaster<span style={{ fontSize: '0.8rem', fontWeight: 500 }}>.ai</span></h1>
        </Link>
        <div className="nav-links">
          {user ? (
            <>
              <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <LayoutDashboard size={18} /> Dashboard
              </Link>
              <div style={{ padding: '0 10px', color: 'var(--text-muted)' }}>|</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ background: 'var(--primary)', color: 'white', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                    {user.name.charAt(0).toUpperCase()}
                </div>
                <span>{user.name} {isAdmin && <span className="badge badge-pending" style={{ padding: '2px 6px', fontSize: '0.6rem' }}>Admin</span>}</span>
              </div>
              <button 
                onClick={handleLogout} 
                className="btn btn-outline" 
                style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}
              >
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
