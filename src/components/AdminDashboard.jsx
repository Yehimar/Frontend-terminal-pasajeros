import React, { useState } from 'react';
import styled from 'styled-components';
import Rutas from './Rutas';
import Horarios from './Horarios';
import Navbar from './Navbar';
import Transportes from './Transportes';
import TransporteHorarios from './TransporteHorario';
import { useLoader } from '../context/LoaderContext';


const AdminDashboard = () => {
  const { showLoader, hideLoader } = useLoader();

  const redireccionar = (id)  => {
      showLoader();
      setTimeout(()=>{
        hideLoader();
        setSeccionActiva(id)
      }, 1500);
  }
  const sectionOperativo = [
    { id: 'rutas', name: "Rutas" },
    { id: 'horarios', name: "Horarios" },
    { id: 'trasnportes', name: "Transportes" },
    {id: 'transporte_horario', name: "Transporte_Horario"}
  ];

  const [seccionActiva, setSeccionActiva] = useState('rutas');

  const renderComponente = () => {
    switch(seccionActiva) {
      case 'rutas':
        return <Rutas/>
      case 'horarios':
        return <Horarios/>
        case 'trasnportes':
            return <Transportes/>
        case 'transporte_horario':
          return <TransporteHorarios />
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

export default AdminDashboard;