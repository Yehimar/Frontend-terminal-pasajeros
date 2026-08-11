import React from 'react';
import styled from 'styled-components';
import { BrowserRouter as Router } from 'react-router-dom';
import NoticiasCarrusel from './NoticiasCarrusel';
import HeaderPrincipal from './HeaderPrincipal';
import ServiciosPrincipal from './ServiciosPrincipal';
import FooterPrincipal from './FooterPrincipal';
import AsideNavPrincipal from './AsideNavPrincipal';

const DashboardPrincipal = () => {
  return (
    <AppContainer>
      <AsideNavPrincipal />
      <MainContent>
        <HeaderPrincipal />
        <section id='noticias'>
          <NoticiasCarrusel/>
        </section>
        <section id='servicios'>
          <ServiciosPrincipal />
        </section>
        <section id='contacto'>
          <FooterPrincipal />
        </section>
      </MainContent>
    </AppContainer>
  );
};

const AppContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f8fafc;
  
  @media (max-width: 767px) {
    flex-direction: column !important;
  }
`;

const MainContent = styled.main`
  flex: 1;
  margin-left: 250px; /* Ancho del aside */
  overflow-x: hidden;
  padding: 0 1rem;
  

  @media (max-width: 767px) {
    margin-left: 0 !important;
    padding: 0 0.5rem !important;
    width: 100% !important;
  }
  
  @media (min-width: 768px) and (max-width: 1024px) {
    margin-left: 200px !important;
    padding: 0 1.5rem !important;
  }
`;

export default DashboardPrincipal;