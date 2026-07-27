import React from 'react';
import styled from 'styled-components';
import { FaWifi, FaCoffee, FaStore, FaParking, FaWheelchair } from 'react-icons/fa';

const ServiciosPrincipal = () => {
  const servicios = [
    { icono: <FaWifi />, nombre: "Wi-Fi Gratis", descripcion: "Acceso a internet en todas las áreas" },
    { icono: <FaCoffee />, nombre: "Cafetería", descripcion: "Variedad de alimentos y bebidas" },
    { icono: <FaStore />, nombre: "Tiendas", descripcion: "Artículos de viaje y recuerdos" },
    { icono: <FaParking />, nombre: "Parqueadero", descripcion: "Seguro y vigilado 24/7" },
    { icono: <FaWheelchair />, nombre: "Accesibilidad", descripcion: "Áreas adaptadas para todos" }
  ];

  return (
    <ServiciosContainer>
      <TituloSeccion>
        <h2>Servicios del Terminal</h2>
      </TituloSeccion>
      
      <ServiciosGrid>
        {servicios.map((servicio, index) => (
          <ServicioCard key={index}>
            <Icono>{servicio.icono}</Icono>
            <h3>{servicio.nombre}</h3>
            <p>{servicio.descripcion}</p>
          </ServicioCard>
        ))}
      </ServiciosGrid>
    </ServiciosContainer>
  );
};

const ServiciosContainer = styled.section`
  padding: 2rem;
  background: white;
`;

const TituloSeccion = styled.div`
  margin-bottom: 1.5rem;
  
  h2 {
    color: #1e40af;
    font-size: 1.5rem;
  }
`;

const ServiciosGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;
`;

const ServicioCard = styled.div`
  background: #f8fafc;
  padding: 1.5rem;
  border-radius: 10px;
  text-align: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  }
  
  h3 {
    color: #1e40af;
    margin: 1rem 0 0.5rem;
    font-size: 1.1rem;
  }
  
  p {
    color: #64748b;
    font-size: 0.9rem;
    line-height: 1.4;
  }
`;

const Icono = styled.div`
  width: 60px;
  height: 60px;
  margin: 0 auto;
  background: #e0f2fe;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #3b82f6;
  font-size: 1.5rem;
`;

export default ServiciosPrincipal;