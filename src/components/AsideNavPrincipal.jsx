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

  img {
    width: 100px;
    height: 80px;
    border-radius: 50%;
  }
`;

const LogoContainer = styled.div`
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
  margin-bottom: 1.5rem;
  
  h2 {
    color: #3b82f6;
    margin-bottom: 0.5rem;
  }
  
  p {
    color: #64748b;
    font-size: 0.9rem;
  }
`;

const NavMenu = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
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
`;

export default AsideNavPrincipal;
 
