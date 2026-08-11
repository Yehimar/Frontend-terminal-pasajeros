import React from 'react'
import icon1 from '../assets/bus.svg';
import icon2 from '../assets/face.svg';
import icon3 from '../assets/air.svg';
import icon4 from '../assets/calendar.svg';
import styled from 'styled-components';

export default function Services() {

    const data = [
        {
            icon: icon1,
            title: 'Servicio al Cliente',
            description: 'Brindamos atención personalizada y soluciones rápidas a tus consultas y necesidades.'
        },
        {
            icon: icon3,
            title: 'Servicio ejecutivo',
            description: ' Algunas líneas ofrecen unidades con aire acondicionado y asientos reclinables.'
        },
        {
            icon: icon4,
            title: 'Informacion y reservas',
            description: 'Se recomienda contactar al terminal para obtener información o visitar la aplicació web para obtener información detallada sobre rutas, horarios y precios, así como para realizar reservas.'
        },
        {
            icon: icon2,
            title: 'Seguridad y comodidad',
            description: ' El terminal busca brindar un viaje seguro y cómodo para sus usuarios. '
        } 
    ];
  return <>
    <Section id="servicios">
        {data.map((service) =>{
            return <div className="service">
                <div className="icon">
                    <img src={service.icon} alt="" />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
            </div>
        })}
    </Section>
  </>
}

const Section = styled.section`
  padding: 5rem 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;

  .service {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 2rem;
    background-color: aliceblue;
    box-shadow: 0 0 10px rgba(0,0,0,0.1);
    border-radius: 10px;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-10px);
      box-shadow: 0 5px 15px rgba(0,0,0,0.35);
    }
  }

  .icon {
    img {
      width: 40px;
      height: 40px;
      object-fit: contain;
    }
  }

  @media (max-width: 767px) {
    padding: 2rem 0.5rem;
    grid-template-columns: 1fr !important;
    gap: 1rem;
    
    .service {
      padding: 1.5rem;
    }
  }

  @media (min-width: 768px) and (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr) !important;
    padding: 3rem 1rem;
    gap: 1.5rem;
  }
`;