import React from 'react';
import styled from 'styled-components';
import { FaUserCircle } from 'react-icons/fa';
import logo from '../assets/logo.png'; 
import { useLoader } from '../context/LoaderContext';

const HeaderPrincipal = () => {
  const { showLoader, hideLoader } = useLoader();

  const redireccionar = ()  => {
      showLoader();
      setTimeout(() => {
      hideLoader(); 
      window.location.href = '/login'; 
    }, 3500);
    
  }

  return (
    <HeaderContainer>
      <Titulo>Terminal de Pasajeros Alí Primera
        <img src={logo} alt="" />
      </Titulo>

      <BotonLogin onClick={()=> redireccionar()}>
        <FaUserCircle /> Iniciar Sesión
      </BotonLogin>
    </HeaderContainer>
  );
};

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background: #ffffff;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
`;

const Titulo = styled.h1`
  color: #1e40af;
  font-size: 1.5rem;
  font-weight: 600;
  img {
            width: 50px;
            height: 50px;
            border-radius: 50%;        
        }
`;

const BotonLogin = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.2rem;
  background: #e0f2fe;
  color: #0369a1;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;
  
  &:hover {
    background: #bae6fd;
  }
  
  svg {
    font-size: 1.2rem;
  }
`;
export default HeaderPrincipal;