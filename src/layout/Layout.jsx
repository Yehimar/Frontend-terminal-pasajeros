import React from 'react';
import styled, { createGlobalStyle } from 'styled-components';

const Layout = ({ children }) => {
  return (
    <>
      {/* Estilos globales que se aplican a TODA la aplicación */}
      <GlobalResponsiveStyles />
      <LayoutContainer>
        <ContentWrapper>
          {children}
        </ContentWrapper>
      </LayoutContainer>
    </>
  );
};

// ============================================
// ESTILOS GLOBALES RESPONSIVE (Más fuertes)
// ============================================

const GlobalResponsiveStyles = createGlobalStyle`
  /* 📱 MÓVIL - FORZAR ESTILOS EN TODOS LOS COMPONENTES */
  @media (max-width: 767px) {
    /* FORZAR SIDEBAR A SER HORIZONTAL */
    aside,
    [class*="Aside"],
    [class*="aside"] {
      width: 100% !important;
      height: auto !important;
      position: relative !important;
      padding: 1rem !important;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1) !important;
      margin-bottom: 0.5rem !important;
      display: flex !important;
      flex-wrap: wrap !important;
      align-items: center !important;
      justify-content: space-between !important;
    }
    
    /* FORZAR CONTENIDO PRINCIPAL SIN MARGEN */
    .MainContent,
    [class*="MainContent"],
    [class*="main-content"] {
      margin-left: 0 !important;
      padding: 0.5rem !important;
      width: 100% !important;
    }
    
    /* FORZAR APP CONTAINER A SER COLUMNA */
    .AppContainer,
    [class*="AppContainer"] {
      flex-direction: column !important;
    }
    
    /* FORZAR TODOS LOS FORMULARIOS A SER FULL WIDTH */
    form,
    [class*="Form"] {
      width: 100% !important;
      max-width: 100% !important;
      padding: 0 0.5rem !important;
    }
    
    /* FORZAR TODOS LOS INPUTS Y BOTONES A SER FULL WIDTH */
    input, 
    button, 
    select, 
    textarea,
    .btn,
    [class*="Button"] {
      width: 100% !important;
      max-width: 100% !important;
      font-size: 16px !important;
    }
    
    /* FORZAR NAV A SER COLUMNA */
    nav,
    [class*="Nav"],
    [class*="nav"] {
      flex-direction: column !important;
      padding: 0.5rem !important;
    }
    
    nav ul,
    [class*="Nav"] ul {
      flex-direction: column !important;
      width: 100% !important;
    }
    
    nav ul li,
    [class*="Nav"] ul li {
      width: 100% !important;
      text-align: center !important;
    }
    
    /* FORZAR GRIDS A UNA COLUMNA */
    [class*="grid"],
    [class*="Grid"] {
      grid-template-columns: 1fr !important;
    }
    
    /* FORZAR TABLAS A SER RESPONSIVE */
    table,
    [class*="Table"] {
      display: block !important;
      width: 100% !important;
      overflow-x: auto !important;
    }
    
    /* FORZAR IMÁGENES A SER RESPONSIVE */
    img {
      max-width: 100% !important;
      height: auto !important;
    }
    
    /* FORZAR CONTENEDORES A SER FULL WIDTH */
    .container,
    [class*="Container"] {
      width: 100% !important;
      max-width: 100% !important;
      padding: 0 0.5rem !important;
    }
  }
  
  /* 📱 TABLET */
  @media (min-width: 768px) and (max-width: 1024px) {
    aside,
    [class*="Aside"] {
      width: 200px !important;
    }
    
    .MainContent,
    [class*="MainContent"] {
      margin-left: 200px !important;
    }
    
    [class*="grid"],
    [class*="Grid"] {
      grid-template-columns: repeat(2, 1fr) !important;
    }
    
    form {
      width: 80% !important;
      max-width: 500px !important;
    }
  }
`;

const LayoutContainer = styled.div`
  min-height: 100vh;
  width: 100%;
  background: #f8fafc;
  overflow-x: hidden;
`;

const ContentWrapper = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  min-height: 100vh;
  
  @media (max-width: 767px) {
    padding: 0 0.5rem;
  }
  
  @media (min-width: 768px) and (max-width: 1024px) {
    padding: 0 1.5rem;
  }
`;

export default Layout;