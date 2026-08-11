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
  padding: 0 2rem;
  
  .tittle {
    text-align: center;
    margin-bottom: 2rem;
    
    h2 {
      font-size: 2.5rem;
      color: #2a2a2a;
      font-weight: 600;
    }
  }
  
  .testimonios {
    display: flex;
    justify-content: center;
    margin: 0 2rem;
    gap: 2rem;
    
    .testimonio {
      background-color: aliceblue;
      padding: 2rem;
      border-radius: 0.5rem;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      flex: 1;
      max-width: 400px;
      
      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 12px rgba(0, 0, 0, 0.2);
      }
      
      p {
        font-size: 1rem;
        line-height: 1.6;
        color: #555;
        margin-bottom: 1rem;
      }
      
      .info {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        margin-top: 1rem;
        gap: 1rem;
        
        img {
          height: 3rem;
          width: 3rem;
          border-radius: 50%;
          object-fit: cover;
        }
        
        .name {
          h4 {
            margin: 0;
            color: #333;
            font-size: 1rem;
          }
          
          span {
            color: #888;
            font-size: 0.85rem;
          }
        }
      }
    }
  }

  /* ============================================
     📱 RESPONSIVE - MÓVIL
     ============================================ */
  @media (max-width: 767px) {
    margin: 2rem 0;
    padding: 0 0.5rem;
    
    .tittle {
      margin-bottom: 1.5rem;
      
      h2 {
        font-size: 1.5rem;
      }
    }
    
    .testimonios {
      flex-direction: column;
      margin: 0;
      gap: 1.5rem;
      align-items: center;
      
      .testimonio {
        max-width: 100%;
        width: 100%;
        padding: 1.5rem;
        
        p {
          font-size: 0.9rem;
        }
        
        .info {
          img {
            height: 2.5rem;
            width: 2.5rem;
          }
          
          .name {
            h4 {
              font-size: 0.9rem;
            }
            
            span {
              font-size: 0.8rem;
            }
          }
        }
      }
    }
  }

  /* ============================================
     📱 RESPONSIVE - TABLET
     ============================================ */
  @media (min-width: 768px) and (max-width: 1024px) {
    margin: 3rem 0;
    padding: 0 1.5rem;
    
    .tittle {
      h2 {
        font-size: 2rem;
      }
    }
    
    .testimonios {
      gap: 1.5rem;
      margin: 0 1rem;
      
      .testimonio {
        padding: 1.5rem;
        max-width: 350px;
        
        p {
          font-size: 0.9rem;
        }
      }
    }
  }
`;

