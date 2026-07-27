import React, { useState } from 'react';
import styled from 'styled-components';
import Navbar from './Navbar';
import LectorRutas from './LectorRutas';
import LectorHorarios from './LectorHorario';
import LectorTransporte from './LectorTransportes';
import { useLoader } from '../context/LoaderContext';

const LectorInfo = () => {
  const {showLoader, hideLoader} = useLoader();

  const redireccionar = (id)=>{
    showLoader();
    setTimeout(()=>{
      hideLoader();
      setSeccionActiva(id);
    }, 1500)
  }

  const sectionOperativo = [
    { id: 'rutas', name: "Rutas" },
    { id: 'horarios', name: "Horarios" },
    { id: 'trasnportes', name: "Transportes" },
  ];

  const [seccionActiva, setSeccionActiva] = useState('rutas');

  const renderComponente = () => {
    switch(seccionActiva) {
      case 'rutas':
        return <LectorRutas/>
      case 'horarios':
        return <LectorHorarios/>
        case 'trasnportes':
            return <LectorTransporte/>
      default:
    }
  };

  return (
    <>
      <Navbar/>
      <Section>
        <div className="rutas">
          <ul>
            {sectionOperativo.map((item) => (
              <li 
                key={item.id}
                className={seccionActiva === item.id ? 'active' : ''}
                onClick={() => redireccionar(item.id)}
              >
                {item.name}
              </li>
            ))}
          </ul>
        </div>

        {renderComponente()}
      </Section>
    </>
  );
};

const Section = styled.section`
  .rutas {
    display: flex;
    justify-content: center;
    margin: 2rem 0 3rem;

    ul {
      display: flex;
      list-style: none;
      gap: 1rem;
      background: #f5f5f5;
      padding: 0.5rem;
      border-radius: 50px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);

      li {
        padding: 0.8rem 2rem;
        cursor: pointer;
        border-radius: 50px;
        transition: all 0.3s ease;
        font-weight: 500;
        color: #555;

        &:hover {
          background: #e0e0e0;
        }
      }

      .active {
        background: rgb(60, 31, 224);
        color: white;
        box-shadow: 0 2px 5px rgba(0,0,0,0.2);
      }
    }
  }
`;

export default LectorInfo;