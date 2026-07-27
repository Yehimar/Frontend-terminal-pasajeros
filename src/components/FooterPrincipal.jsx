import React from 'react';
import styled from 'styled-components';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

const FooterPrincipal = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <h3>Terminal Alí Primera</h3>
          <p>Conectando destinos, uniendo corazones desde 2013.</p>
          <RedesSociales>
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
          </RedesSociales>
        </FooterSection>
        
        <FooterSection>
          <h3>Contacto</h3>
          <ContactoItem>
            <FaPhone /> +58 269-1234567
          </ContactoItem>
          <ContactoItem>
            <a target='_blank' href="https://l.instagram.com/?u=https%3A%2F%2Ftaplink.cc%2Fterminaldepasajerosaliprimera%3Ffbclid%3DPAZXh0bgNhZW0CMTEAAadPtyi1DpmzLFDC7Io9BFjz6-wVXghhngAyVh-eIyWNiKloJA6-68ee9_W5Og_aem_4UhT1ztxkzmIks5b2hkm3w&e=AT3as-81FE21YSK6Kdkvg0ZMCsgn5dGaFZ3p8k4h75Scza8GOrQ5-RKxPRllGMMC-JbnL2Xdch0wrQ9ngd-ItoRr7OuMq7n4Uv7J084">taplink.cc/terminalpasajerosaliprimera</a> 
          </ContactoItem>
          <ContactoItem>
            <FaMapMarkerAlt /> Av. Principal, Punto Fijo, Venezuela
          </ContactoItem>
        </FooterSection>
        
        <FooterSection>
          <h3>Enlaces Rápidos</h3>
          <Enlace href="#noticias">Noticias</Enlace>
          <Enlace href="#servicios">Servicios</Enlace>
        </FooterSection>
      </FooterContent>
      
      <FooterBottom>
        <p>&copy; {new Date().getFullYear()} Terminal de Pasajeros Alí Primera. Todos los derechos reservados.</p>
      </FooterBottom>
    </FooterContainer>
  );
};

const FooterContainer = styled.footer`
  background: #1e40af;
  color: white;
  padding: 3rem 0 0;
`;

const FooterContent = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  padding: 0 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const FooterSection = styled.div`
  h3 {
    font-size: 1.2rem;
    margin-bottom: 1.5rem;
    position: relative;
    padding-bottom: 0.5rem;
    
    &:after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0;
      width: 50px;
      height: 2px;
      background: #93c5fd;
    }
  }
  
  p {
    color: #e0f2fe;
    line-height: 1.6;
    margin-bottom: 1rem;
  }
`;

const RedesSociales = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  
  a {
    color: white;
    background: rgba(255,255,255,0.1);
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    
    &:hover {
      background: #3b82f6;
      transform: translateY(-3px);
    }
  }
`;

const ContactoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  color: #e0f2fe;
  
  svg {
    color: #93c5fd;
  }

  a{
    color: white
  }
`;

const Enlace = styled.a`
  display: block;
  color: #e0f2fe;
  margin-bottom: 0.8rem;
  text-decoration: none;
  transition: all 0.2s ease;
  
  &:hover {
    color: white;
    transform: translateX(5px);
  }
`;

const FooterBottom = styled.div`
  text-align: center;
  padding: 1.5rem;
  margin-top: 2rem;
  background: rgba(0,0,0,0.1);
  font-size: 0.9rem;
  color: #bfdbfe;
`;

export default FooterPrincipal;