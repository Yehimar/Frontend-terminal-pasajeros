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
        <section id='inicio'>
        <AsideNavPrincipal />
        </section>
        <MainContent>
          <HeaderPrincipal />
          <section id='noticias'>
          <NoticiasCarrusel/>
          </section>
          <section id ='servicios'>
          <ServiciosPrincipal />
          </section>
          <section id ='contacto'>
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
`;

const MainContent = styled.main`
  flex: 1;
  margin-left: 250px; /* Ancho del aside */
  overflow-x: hidden;
`;

export default DashboardPrincipal;
