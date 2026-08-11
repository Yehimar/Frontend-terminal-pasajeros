import React from 'react';
import styled from 'styled-components';
import { NavLink} from 'react-router-dom';
import { FaHome, FaNewspaper, FaInfoCircle, FaBus, FaUser } from 'react-icons/fa';
import logo from '../assets/logo.png';

const  AsideNavPrincipal = () => {
    
  return (
    <AsideContainer>
      <LogoContainer>
        <h2>Terminal Alí Primera</h2>
        <img src={logo} alt="" />
        <p>Conectando destinos</p>
      </LogoContainer>
      
      <NavMenu>
        <NavItem href="#inicio">
          <FaHome /> Inicio
        </NavItem>
        <NavItem href="#noticias">
          <FaNewspaper /> Noticias
        </NavItem>
        <NavItem href="#informacion">
          <FaInfoCircle /> Información
        </NavItem>
        <NavItem href = "#servicios">
          <FaBus /> Servicios
        </NavItem>
        <NavItem href = "#contacto">
          <FaUser /> Contacto
        </NavItem>
      </NavMenu>
      
      <HorarioTerminal>
        <h4>Horario de Operación</h4>
        <p>Lunes a Domingo</p>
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
  background: #cad1f6;
  background: linear-gradient(135deg, rgba(202, 209, 246, 0.6), rgba(224, 231, 255, 0.6));
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 2px 0 10px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  z-index: 100;
  overflow-y: auto;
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
    padding: 0.6rem 1rem !important;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1) !important;
    margin-bottom: 0.5rem !important;
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    
    img {
      width: 35px !important;
      height: 30px !important;
    }
  }
  @media (min-width: 768px) and (max-width: 1024px) {
    width: 200px !important;
    padding: 1rem !important;
    
    img {
      width: 65px !important;
      height: 55px !important;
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
      font-size: 0.85rem !important;
      margin-bottom: 0 !important;
      white-space: nowrap !important;
    }
    
    p {
      display: none !important;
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
    align-items: center !important;
  }

  @media (min-width: 768px) and (max-width: 1024px) {
    gap: 0.3rem !important;
  }
`;

const NavItem = styled.a`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.8rem 1rem;
  border-radius: 8px;
  color: #64748b;
  text-decoration: none;
  transition: all 0.2s ease;
  cursor: pointer;

  &:hover {
    background: #f0f7ff;
    color: #3b82f6;
  }


  @media (max-width: 767px) {
    padding: 0.35rem 0.7rem !important;
    font-size: 0.7rem !important;
    gap: 0.3rem !important;
    border-radius: 20px !important;
    border: 1px solid rgba(59, 130, 246, 0.2) !important;
    background: rgba(255, 255, 255, 0.5) !important;
    
    svg {
      font-size: 0.7rem !important;
    }
    
    &:hover {
      background: rgba(59, 130, 246, 0.15) !important;
    }
  }

  @media (min-width: 768px) and (max-width: 1024px) {
    padding: 0.5rem 0.8rem !important;
    font-size: 0.8rem !important;
    
    svg {
      font-size: 0.85rem !important;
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
    display: none !important;
  }

  @media (min-width: 768px) and (max-width: 1024px) {
    padding-top: 1rem !important;
    
    h4 {
      font-size: 0.8rem !important;
    }
    
    p {
      font-size: 0.75rem !important;
    }
  }
`;

export default AsideNavPrincipal;