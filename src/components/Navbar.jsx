import React, { useState } from 'react'
import styled from 'styled-components'
import logo from '../assets/logo.png'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'
import { useLoader } from '../context/LoaderContext'

function Navbar() {
  const auth = useAuth();
  const navigate = useNavigate();
  const { showLoader, hideLoader } = useLoader();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const handleLogout = () => {
    showLoader(); 
  
    setTimeout(() => {
      auth.logout();       
      hideLoader();        
      navigate('/login');  
    }, 3500);
  };

  const toggleMenu = () => {
    setMenuAbierto(!menuAbierto);
  };

  const cerrarMenu = () => {
    setMenuAbierto(false);
  };

  return (
    <Nav>
      <div className='brand'>
        <div className="container">
          <img src={logo} alt="" />
          <span>Alí Primera</span>
        </div>
        <div className={`toggle ${menuAbierto ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <ul className={menuAbierto ? 'active' : ''}>
        <li> <a href="#home" onClick={cerrarMenu}>Home</a></li>
        <li> <a href="#servicios" onClick={cerrarMenu}>Servicios</a></li>
        <li> <a href="#recomendaciones" onClick={cerrarMenu}>Lugares</a></li>
        <li> <a href="#testimonios" onClick={cerrarMenu}>Testimonios</a></li>
        {auth.isAuthenticated && (
          <li className="mobile-logout">
            <button className='btn-shine' onClick={handleLogout}>Cerrar sesión</button>
          </li>
        )}
      </ul>

      {auth.isAuthenticated && (
        <button className='btn-shine desktop-logout' onClick={handleLogout}>Cerrar sesión</button>
      )}
    </Nav>
  )
}

export default Navbar


const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 1rem;
  background: white;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  border-radius: 12px;
  margin: 0.5rem 0;
  position: relative;
  z-index: 50;
  
  .brand {
    display: flex;
    align-items: center;
    gap: 1rem;
    
    .container {
      display: flex;
      align-items: center;
      gap: 10px;
      font-family: 'Poppins', sans-serif;
      font-weight: 600;
      font-size: 1.2rem;
      color: #2a2a2a;
      
      img {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        object-fit: cover;
      }
    }
    
    .toggle {
      display: none;
      flex-direction: column;
      cursor: pointer;
      gap: 5px;
      padding: 5px;
      
      span {
        display: block;
        width: 25px;
        height: 3px;
        background: #2a2a2a;
        border-radius: 3px;
        transition: all 0.3s ease;
      }
      
      &.active {
        span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 6px);
        }
        span:nth-child(2) {
          opacity: 0;
        }
        span:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -6px);
        }
      }
    }
  }
  
  ul {
    display: flex;
    list-style: none;
    gap: 20px;
    font-family: 'Poppins', sans-serif;
    font-weight: 500;
    margin: 0;
    padding: 0;
    align-items: center;
    
    li {
      a {
        text-decoration: none;
        color: #2a2a2a;
        transition: all 0.3s ease-in-out;
        font-size: 0.95rem;
        
        &:hover {
          color: rgb(29, 255, 104);
          transform: translateY(-3px);
        }
      }
    }
    
    .mobile-logout {
      display: none;
    }
  }
  
  .desktop-logout {
    position: relative;
    margin: 0;
    padding: 10px 20px;
    width: auto;
    height: 40px;
    font-size: 10px;
    letter-spacing: 1px;
    outline: none;
    text-decoration: none;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    text-transform: uppercase;
    background-color: #fff;
    border: 1px solid rgba(206, 13, 13, 0.6);
    border-radius: 10px;
    color: rgb(255, 29, 29);
    font-weight: 400;
    font-family: inherit;
    z-index: 0;
    overflow: hidden;
    transition: all 0.3s cubic-bezier(0.02, 0.01, 0.47, 1);
    white-space: nowrap;
    
    &:hover {
      animation: rotate624 0.7s ease-in-out both;
    }
    
    &:hover span {
      animation: storm1261 0.7s ease-in-out both;
      animation-delay: 0.06s;
    }
  }
  
  @media (max-width: 767px) {
    flex-wrap: wrap;
    padding: 0.5rem;
    border-radius: 8px;
    margin: 0.3rem 0;
    
    .brand {
      width: 100%;
      justify-content: space-between;
      
      .container {
        font-size: 1rem;
        
        img {
          width: 40px;
          height: 40px;
        }
      }
      
      .toggle {
        display: flex !important;
      }
    }
    
    ul {
      display: none;
      flex-direction: column;
      width: 100%;
      gap: 0;
      padding: 0.5rem 0;
      border-top: 1px solid #e5e7eb;
      margin-top: 0.5rem;
      
      &.active {
        display: flex !important;
      }
      
      li {
        width: 100%;
        text-align: center;
        padding: 0.6rem 0;
        border-bottom: 1px solid #f3f4f6;
        
        &:last-child {
          border-bottom: none;
        }
        
        a {
          display: block;
          font-size: 0.9rem;
          padding: 0.2rem 0;
        }
      }
      
      .mobile-logout {
        display: block !important;
        padding-top: 0.5rem;
        
        button {
          width: 100% !important;
          justify-content: center;
          padding: 10px !important;
          font-size: 0.85rem !important;
          height: auto !important;
        }
      }
    }
    
    .desktop-logout {
      display: none !important;
    }
  }

  @media (min-width: 768px) and (max-width: 1024px) {
    padding: 0.5rem 1.5rem;
    
    .brand .container {
      font-size: 1.1rem;
      
      img {
        width: 45px;
        height: 45px;
      }
    }
    
    ul li a {
      font-size: 0.85rem;
    }
    
    .desktop-logout {
      padding: 8px 15px;
      font-size: 9px;
      height: 35px;
    }
  }
`;

const rotate624 = `
  0% { transform: rotate(0deg) translate3d(0, 0, 0); }
  25% { transform: rotate(3deg) translate3d(0, 0, 0); }
  50% { transform: rotate(-3deg) translate3d(0, 0, 0); }
  75% { transform: rotate(1deg) translate3d(0, 0, 0); }
  100% { transform: rotate(0deg) translate3d(0, 0, 0); }
`;

const storm1261 = `
  0% { transform: translate3d(0, 0, 0) translateZ(0); }
  25% { transform: translate3d(4px, 0, 0) translateZ(0); }
  50% { transform: translate3d(-3px, 0, 0) translateZ(0); }
  75% { transform: translate3d(2px, 0, 0) translateZ(0); }
  100% { transform: translate3d(0, 0, 0) translateZ(0); }
`;