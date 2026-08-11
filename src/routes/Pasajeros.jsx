import React, { useState, useEffect } from 'react'
import ScrollToTop from '../components/ScrollToTop'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Recommend from '../components/Recommend'
import Testimonials from '../components/Testimonials'
import Footer from '../components/Footer'
import Reservas from '../components/Reservas'
import axios from 'axios'
import { useAuth } from '../auth/AuthProvider'
import NoticiasCarrusel from '../components/NoticiasCarrusel'
import AsideNavPasajeros from '../components/AsideNavPasajeros'
import styled from 'styled-components'
import FooterPrincipal from '../components/FooterPrincipal'

export default function Pasajeros() {
  const [reservas, setReservas] = useState([]);
  const [editingReserva, setEditingReserva] = useState(null);
  const auth = useAuth();

  useEffect(() => {
    const fetchReservas = async () => {
      try {
        if (auth.isAuthenticated) {
          const response = await axios.get('https://backend-terminal-pasajeros.onrender.com/reservas/usuario', {
            headers: {
              'Authorization': `Bearer ${auth.accessToken}`
            }
          });
          setReservas(response.data);
        }
      } catch (error) {
        console.error("Error cargando reservas:", error);
        if (error.response?.status === 401) {
          auth.logout();
        }
      }
    };
    fetchReservas();
  }, [auth.isAuthenticated, auth.accessToken]);

  return (
    <>
      <ScrollToTop />
      <AppContainer>
        <AsideNavPasajeros />
        <MainContent>
          <Navbar />
          <section id='inicio'>
            <Hero 
              setReservas={setReservas} 
              editingReserva={editingReserva}
              setEditingReserva={setEditingReserva} 
            />
          </section>
          <Reservas 
            reservas={reservas} 
            setReservas={setReservas}
            setEditingReserva={setEditingReserva} 
          />
          <section id='servicios'>
            <Services />
          </section>
          <section id='noticias'>
            <NoticiasCarrusel />
          </section>
          <section id='recomendaciones'>
            <Recommend setEditingReserva={setEditingReserva}/>
          </section>
          <Testimonials />
          <section id='contacto'>
            <FooterPrincipal />
          </section>
        </MainContent>
      </AppContainer>
    </>
  )
}

const AppContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f8fafc;

  /* 📱 MÓVIL - El sidebar se vuelve horizontal */
  @media (max-width: 767px) {
    flex-direction: column !important;
  }
`;

const MainContent = styled.main`
  flex: 1;
  margin-left: 250px; /* Ancho del aside */
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  padding: 0 1rem;

  /* 📱 MÓVIL - Sin margen izquierdo */
  @media (max-width: 767px) {
    margin-left: 0 !important;
    padding: 0 0.5rem !important;
    width: 100% !important;
  }

  /* 📱 TABLET - Margen más pequeño */
  @media (min-width: 768px) and (max-width: 1024px) {
    margin-left: 200px !important;
    padding: 0 1.5rem !important;
  }
`;