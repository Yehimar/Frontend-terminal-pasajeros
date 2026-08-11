import React from 'react';
import styled from 'styled-components';
import { NavLink, useNavigate } from 'react-router-dom';
import { FaHome, FaNewspaper, FaInfoCircle, FaBus, FaUser } from 'react-icons/fa';
import logo from '../assets/logo.png';
import { useLoader } from '../context/LoaderContext';
import { Navigate } from 'react-router-dom';

const  AsideLogin = () => {
  const {showLoader, hideLoader} = useLoader();
  
  const redireccionar = (ruta, evento) => {
    evento.preventDefault(); 
    showLoader(); 
    setTimeout(() => {
      hideLoader(); 
      window.location.href = ruta; 
    }, 2000); 
  };

  return (
    <AsideContainer>
      <LogoContainer>
        <h2>Terminal Alí Primera</h2>
        <img src={logo} alt="" />
        <p>Conectando destinos</p>
      </LogoContainer>
      
      <NavMenu>
        <NavItem to="/login" onClick={(e) => redireccionar("/login", e)}>
          <FaHome /> Login
        </NavItem>
        <NavItem to="/signup" onClick={(e) => redireccionar("/signup", e)}>
          <FaNewspaper /> Sign up
        </NavItem>
        <NavItem to="/principal" onClick={(e) => redireccionar("/principal", e)}>
          <FaNewspaper /> Home
        </NavItem>
      </NavMenu>
      
      <HorarioTerminal>
        <h4>Horario de Operación</h4>
        <p>Lunes a Lunes</p>
        <p>5:00 AM - 10:00 PM</p>
      </HorarioTerminal>
    </AsideContainer>
  );
};

const AsideContainer = styled.aside`
  width: 250px;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  background: #ffffff;
  box-shadow: 2px 0 10px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  z-index: 100;
  transition: all 0.3s ease;
  
  img {
    width: 100px;
    height: 80px;
    border-radius: 50%;
  }

  @media (max-width: 767px) {
    width: 100% !important;
    height: auto !important;
    position: relative !important;
    flex-direction: row !important;
    flex-wrap: wrap !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding: 0.8rem 1rem !important;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1) !important;
    margin-bottom: 0.5rem !important;
    
    img {
      width: 40px !important;
      height: 35px !important;
    }
  }
  
  @media (min-width: 768px) and (max-width: 1024px) {
    width: 200px !important;
    padding: 1rem !important;
    
    img {
      width: 70px !important;
      height: 60px !important;
    }
  }
`;

const LogoContainer = styled.div`
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
  margin-bottom: 1.5rem;
  
  h2 {
    color: #3b82f6;
    margin-bottom: 0.5rem;
    font-size: 1.2rem;
  }
  
  p {
    color: #64748b;
    font-size: 0.9rem;
  }

  @media (max-width: 767px) {
    padding-bottom: 0 !important;
    border-bottom: none !important;
    margin-bottom: 0 !important;
    display: flex !important;
    align-items: center !important;
    gap: 0.5rem !important;
    flex: 1 !important;
    
    h2 {
      font-size: 0.9rem !important;
      margin-bottom: 0 !important;
      white-space: nowrap !important;
    }
    
    p {
      display: none !important; /* Ocultar en móvil */
    }
  }
 
  @media (min-width: 768px) and (max-width: 1024px) {
    padding-bottom: 1rem !important;
    margin-bottom: 1rem !important;
    
    h2 {
      font-size: 1rem !important;
    }
    
    p {
      font-size: 0.8rem !important;
    }
  }
`;

const NavMenu = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
  

  @media (max-width: 767px) {
    flex-direction: row !important;
    flex-wrap: wrap !important;
    gap: 0.3rem !important;
    flex: none !important;
    justify-content: flex-end !important;
  }

  @media (min-width: 768px) and (max-width: 1024px) {
    gap: 0.3rem !important;
  }
`;

const NavItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.8rem 1rem;
  border-radius: 8px;
  color: #64748b;
  text-decoration: none;
  transition: all 0.2s ease;
  
  &:hover {
    background: #f0f7ff;
    color: #3b82f6;
  }
  
  &.active {
    background: #e0f2fe;
    color: #0369a1;
    font-weight: 500;
  }
  
  svg {
    font-size: 1.1rem;
  }

  @media (max-width: 767px) {
    padding: 0.4rem 0.7rem !important;
    font-size: 0.75rem !important;
    gap: 0.3rem !important;
    border-radius: 20px !important;
    border: 1px solid #e2e8f0 !important;
    
    svg {
      font-size: 0.8rem !important;
    }
  }

  @media (min-width: 768px) and (max-width: 1024px) {
    padding: 0.6rem 0.8rem !important;
    font-size: 0.85rem !important;
    
    svg {
      font-size: 0.9rem !important;
    }
  }
`;

const HorarioTerminal = styled.div`
  padding-top: 1.5rem;
  border-top: 1px solid #e2e8f0;
  margin-top: auto;
  
  h4 {
    color: #3b82f6;
    margin-bottom: 0.5rem;
    font-size: 1rem;
  }
  
  p {
    color: #64748b;
    font-size: 0.9rem;
    margin-bottom: 0.3rem;
  }
  
  @media (max-width: 767px) {
    display: none !important; /* Ocultar en móvil */
  }
  
  @media (min-width: 768px) and (max-width: 1024px) {
    padding-top: 1rem !important;
    
    h4 {
      font-size: 0.85rem !important;
    }
    
    p {
      font-size: 0.8rem !important;
    }
  }
`;

export default AsideLogin;