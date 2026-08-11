import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaEdit, FaTrashAlt } from 'react-icons/fa';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Reservas = ({ reservas, setReservas, setEditingReserva }) => { 
  const formatFecha = (fecha) => new Date(fecha).toLocaleDateString('es-ES');
  const [currentReserva, setCurrentReserva] = useState(null);

  const handleModificar = (reserva) => {
    if (!reserva.id_asignacion) {
      toast.error('Error: Falta información de la reserva');
      return;
    }
    setEditingReserva({
      id_reserva: reserva.id_reserva,
      id_asignacion: reserva.id_asignacion, 
      id_ruta: reserva.id_ruta, 
      id_horario: reserva.id_horario, 
      destino: reserva.destino,
      fecha_asignacion: reserva.fecha_reserva,
      hora_salida: reserva.hora_salida,
      linea: reserva.tipo_transporte,
      precio: reserva.precio
    });
    
    
    document.getElementById('hero').scrollIntoView({ behavior: 'smooth' });
  };

  const handleCancelar = async (idReserva) => {
    try {
      await axios.delete(`https://backend-terminal-pasajeros.onrender.com/reservas/${idReserva}`);
      
      setReservas(reservas.filter(reserva => reserva.id_reserva !== idReserva));
      toast.success('Reserva cancelada correctamente');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al cancelar la reserva');
    }
  };

  const confirmarcancelacion = (id) => {
      toast.info(
        <MensajeAlerta>
          <h4>¿Seguro que quieres cancelar tu reserva?</h4>
          <p>¿Desea confirmar la canelacion con el datos seleccionado?</p>
          <div className="botones-alerta">
            <button onClick={() => {
              toast.dismiss();
              handleCancelar(id);
            }}>
              Confirmar
            </button>
            <button onClick={() =>toast.dismiss()}>
              Cancelar
            </button>
          </div>
        </MensajeAlerta>,
      {
        position: "top-center",
        autoClose: false,
        closeButton: false,
        closeOnClick: false,
        draggable: false,
        className: 'toast-alerta',
       
      }
    );
  };
  return (
    <ReservasContainer>
    <h2>Tus Reservas Recientes</h2>
    <TablaReservas>
      <thead>
        <tr>
          <th>Origen</th>
          <th>Destino</th>
          <th>Fecha Viaje</th>
          <th>Hora Salida</th>
          <th>Línea</th>
          <th>Precio</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {reservas.map((reserva) => (
          <Ticket key={reserva.id_reserva}>
            <td>Punto Fijo</td>
            <td>{reserva.destino}</td>
            <td>{formatFecha(reserva.fecha_reserva)}</td>
            <td>{reserva.hora_salida}</td>
            <td>{reserva.tipo_transporte}</td>
            <td>${reserva.precio}</td>
            <td className="acciones">
            <BotonModificar onClick={() => handleModificar(reserva)}>
                  <FaEdit /> Modificar
                </BotonModificar>
                <BotonCancelar onClick={() => confirmarcancelacion(reserva.id_reserva)}>
                  <FaTrashAlt /> Cancelar
                </BotonCancelar>
            </td>
          </Ticket>
        ))}
      </tbody>
    </TablaReservas>
  </ReservasContainer>
);
};

const ReservasContainer = styled.div`
  padding: 2rem;
  background: #f9f9f9;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  
  h2 {
    color: #5d5d5d;
    margin-bottom: 1.5rem;
    font-weight: 500;
    text-align: center;
  }

  /* 📱 MÓVIL */
  @media (max-width: 767px) {
    padding: 1rem 0.5rem;
    
    h2 {
      font-size: 1.2rem;
      margin-bottom: 1rem;
    }
  }
`;

const TablaReservas = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 15px;
  
  th {
    background: #a8d8ea;
    color: #5d5d5d;
    padding: 12px;
    text-align: left;
    font-weight: 500;
  }

  @media (max-width: 767px) {
    border-spacing: 0 10px;
    
    thead {
      display: none !important;
    }
    
    tbody, tr, td {
      display: block !important;
    }
    
    tr {
      margin-bottom: 1rem;
      border: 1px solid #e5e7eb;
      border-radius: 10px;
      background: white;
      padding: 0.5rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }
    
    td {
      display: flex !important;
      justify-content: space-between !important;
      align-items: center !important;
      padding: 0.6rem 0.8rem !important;
      border-bottom: 1px solid #f3f4f6 !important;
      text-align: right !important;
      font-size: 0.85rem;
      
      &:last-child {
        border-bottom: none !important;
      }
      
      &::before {
        content: attr(data-label) !important;
        font-weight: 600 !important;
        color: #14213d !important;
        text-align: left !important;
        flex-shrink: 0;
        margin-right: 1rem;
      }
    }
    
    .acciones {
      display: flex !important;
      gap: 0.5rem !important;
      justify-content: flex-end !important;
      flex-wrap: wrap !important;
      
      &::before {
        content: "Acciones" !important;
      }
    }
  }


  @media (min-width: 768px) and (max-width: 1024px) {
    th, td {
      padding: 8px 10px !important;
      font-size: 0.85rem !important;
    }
    
    .acciones {
      flex-direction: column !important;
      gap: 0.3rem !important;
    }
  }
`;

const Ticket = styled.tr`
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  }
  
  td {
    padding: 15px;
    border: none;
    color: #6c757d;
    
    &:first-child {
      border-top-left-radius: 10px;
      border-bottom-left-radius: 10px;
    }
    
    &:last-child {
      border-top-right-radius: 10px;
      border-bottom-right-radius: 10px;
    }
  }
  
  .acciones {
    display: flex;
    gap: 10px;
  }


  @media (max-width: 767px) {
    &:hover {
      transform: none !important;
    }
  }
`;

const BotonBase = styled.button`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 12px;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  }


  @media (max-width: 767px) {
    padding: 6px 10px !important;
    font-size: 12px !important;
    gap: 3px !important;
    
    svg {
      font-size: 12px !important;
    }
  }
`;

const BotonModificar = styled(BotonBase)`
  background: #f8e58c;
  color: #8a6d3b;
  
  &:hover {
    background: #f5d76e;
  }
`;

const BotonCancelar = styled(BotonBase)`
  background: #f5b5b5;
  color: #a94442;
  
  &:hover {
    background: #f0a1a1;
  }
`;

const MensajeAlerta = styled.div`
  padding: 0.5rem;
  
  h4 {
    margin: 0 0 0.5rem 0;
    color: #5d5d5d;
    font-weight: 500;
  }
  
  p {
    margin: 0 0 1rem 0;
    color: #7a7a7a;
    font-size: 0.9rem;
  }
  
  .botones-alerta {
    display: flex;
    gap: 0.5rem;
    justify-content: flex-end;
    
    button {
      border: none;
      padding: 0.3rem 0.8rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.8rem;
      
      &:first-child {
        background: #a8d8ea;
        color: #2c3e50;
      }
      
      &:last-child {
        background: #f5b5b5;
        color: #a94442;
      }
    }
  }
`;


export default Reservas;