import React from 'react'
import styled from 'styled-components'
import avatar1 from '../assets/avatar1.png'
import avatar2 from '../assets/avatar2.png'
import avatar3 from '../assets/avatar3.png'

export default function Testimonials() {


  return <>
  <Section id="testimonios">
  <div className="tittle">
        <h2>Clientes satisfechos</h2>
    </div>
    <div className="testimonios">
       <div className="testimonio">
        <p>La usé desde el móvil mientras iba al trabajo. ¡En 2 minutos tenía mi ticket confirmado</p>

        <div className="info">
            <img src={avatar1} alt="Avatar" />
            <div className="name">
                <h4>Juan Perez</h4>
                <span>Cliente frecuente</span>
            </div>
        </div>
       </div>
       <div className="testimonio">
        <p>Reservar mi pasaje nunca fue tan fácil. Todo rápido, claro y sin hacer cola.</p>

        <div className="info">
            <img src={avatar2} alt="Avatar" />
            <div className="name">
                <h4>Damon Salvatore</h4>
                <span>Cliente frecuente</span>
            </div>
        </div>
       </div>
       <div className="testimonio">
        <p>Me encantó que pude ver las rutas y horarios en un solo lugar. Súper práctica.</p>

        <div className="info">
            <img src={avatar3} alt="Avatar" />
            <div className="name">
                <h4>Claudia Pech</h4>
                <span>Cliente frecuente</span>
            </div>
        </div>
       </div>

    </div>
  </Section>
   
  </>
}

const Section = styled.section`
    margin: 5rem 0;
    .tittle{
        text-align: center;
        margin-bottom: 2rem;
    }
    .testimonios{
    display: flex;
    justify-content: center;
    margin: 0 2rem;
    gap: 2rem;
    .testimonio{
    background-color: aliceblue;
    padding: 2rem;
    border-radius: 0.5rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    &:hover{
        transform: translateY(-5px);
        box-shadow: 0 8px 12px rgba(0, 0, 0, 0.2);
    }
    .info{
        display: flex;
        align-items: center;
        justify-content: flex-start;
        margin-top: 1rem;
        img{
        height: 3rem;
        border-radius: 3rem;
        }
    }
    }    
    }
`;
