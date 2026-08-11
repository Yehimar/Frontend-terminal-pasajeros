import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaEye, FaSearch, FaFilter } from 'react-icons/fa';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './Navbar';
import axios from 'axios';

const ReservasLineas = () => {
  const formatFecha = (fecha) => new Date(fecha).toLocaleDateString('es-ES');
  const formatFechaHora = (fecha) => {
    const opciones = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    };
    return new Date(fecha).toLocaleDateString('es-ES', opciones);
  };
  const [reserva, setReserva] = useState([]); 
  const [modalAbierto, setModalAbierto] = useState(false);
  const [reservaSeleccionada, setReservaSeleccionada] = useState(null);
  const [filtro, setFiltro] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('Todos');



  const fetchReservas = async () => {
    try {
      const token = localStorage.getItem('accessToken');
      if (!token) throw new Error('No autorizado');
      
     
      const response = await axios.get('https://backend-terminal-pasajeros.onrender.com/reservas/todas', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setReserva(response.data);
    } catch (error) {
      console.error('Error al cargar reservas:', error);
      toast.error('Error al cargar reservas');
    }
  };

 

  useEffect(() => {
    fetchReservas();
  }, []);
  
  const filtrarReservas = () => { 
    return reserva.filter(reserva => {
      const busqueda = filtro.toLowerCase();
      const coincideTexto = (
        (reserva.destino && reserva.destino.toLowerCase().includes(busqueda)) ||
        (reserva.tipo_transporte && reserva.tipo_transporte.toLowerCase().includes(busqueda)) ||
        (reserva.fecha_reserva && reserva.fecha_reserva.includes(busqueda))
      );

      const coincideEstado = filtroEstado === 'Todos' || reserva.estado === filtroEstado;

      return coincideTexto && coincideEstado;
    });
  };

  const verDetalles = (idReserva) => {
    const reservaEncontrada = reserva.find(r => r.id_reserva === idReserva || r.id_reserva_original === idReserva);
    if (!reservaEncontrada) {
      toast.error("Reserva no encontrada");
      return;
    }
    setReservaSeleccionada(reservaEncontrada);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setReservaSeleccionada(null);
  };

  return (
    <>
      <Navbar />
      <ReservasContainer>
        <h2>Reservas de Usuarios</h2>
        
        <ControlesFiltro>
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Buscar por ruta destino, linea o fecha..."
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
            />
          </div>
          
          <div className="filter-box">
            <FaFilter className="filter-icon" />
            <select
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
            >
              <option value="Todos">Todos los estados</option>
              <option value="Confirmada">Confirmadas</option>
              <option value="Cancelada">Canceladas</option>
            </select>
          </div>
        </ControlesFiltro>
        
        <TablaReservas>
          <thead>
            <tr>
              <th>Ruta</th>
              <th>Linea</th>
              <th>Horario</th>
              <th>Fecha reservada</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {filtrarReservas().map((reserva) => (
              <Ticket key={reserva.id_reserva || reserva.id_reserva_original}>
                <td>Punto Fijo → {reserva.destino}</td>
                <td>{reserva.tipo_transporte}</td>
                <td>{reserva.hora_salida}</td>
                <td>{formatFecha(reserva.fecha_reserva)}</td>
                <td>
                  <EstadoBadge estado={reserva.estado}>
                    {reserva.estado}
                  </EstadoBadge>
                </td>
                <td className="acciones">
                  <BotonVer onClick={() => verDetalles(reserva.id_reserva || reserva.id_reserva_original)}>
                    <FaEye /> Ver
                  </BotonVer>
                </td>
              </Ticket>
            ))}
          </tbody>
        </TablaReservas>
      </ReservasContainer>

      {modalAbierto && reservaSeleccionada && (
  <ModalOverlay>
    <ModalContainer>
      <ModalHeader>
        <h3>Detalles de Reserva #{reservaSeleccionada.id_reserva || reservaSeleccionada.id_reserva_original}</h3>
      </ModalHeader>
      <ModalBody>
        <DetalleItem>
          <span>Usuario:</span>
          <span>{reservaSeleccionada.nombre}</span>
        </DetalleItem>
        <DetalleItem>
          <span>Teléfono:</span>
          <span>{reservaSeleccionada.telefono}</span>
        </DetalleItem>
        <DetalleItem>
          <span>Email:</span>
          <span>{reservaSeleccionada.email}</span>
        </DetalleItem>
        {reservaSeleccionada.estado === 'Cancelada' ? (
          <>
            <DetalleItem>
              <span>Fecha de cancelación:</span>
              <span>{formatFechaHora(reservaSeleccionada.fecha_cancelacion)}</span>
            </DetalleItem>
            <DetalleItem>
              <span>Fecha original de la reserva:</span>
              <span>{formatFecha(reservaSeleccionada.fecha_creacion)}</span>
            </DetalleItem>
          </>
        ) : (
          <DetalleItem>
            <span>Fecha cuando hizo la reserva:</span>
            <span>{formatFechaHora(reservaSeleccionada.fecha_creacion)}</span>
          </DetalleItem>
        )}
        <DetalleItem>
          <span>Estado:</span>
          <EstadoBadge estado={reservaSeleccionada.estado}>
            {reservaSeleccionada.estado}
          </EstadoBadge>
        </DetalleItem>
      </ModalBody>
      <ModalFooter>
        <BotonVolver onClick={cerrarModal}>
          Volver
        </BotonVolver>
      </ModalFooter>
    </ModalContainer>
  </ModalOverlay>
)}
    </>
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

  .table-responsive-wrap {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    margin: 1rem 0;
    border-radius: 10px;
  }

  /* 📱 MÓVIL */
  @media (max-width: 767px) {
    padding: 1rem 0.5rem;
    
    h2 {
      font-size: 1.2rem;
      margin-bottom: 1rem;
    }
    
    .table-responsive-wrap {
      overflow-x: visible;
      margin: 0.5rem 0;
    }
  }
`;

const ControlesFiltro = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  
  .search-box, .filter-box {
    display: flex;
    align-items: center;
    background: white;
    padding: 0.5rem 1rem;
    border-radius: 50px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
    flex: 1;
    min-width: 250px;
    
    .search-icon, .filter-icon {
      color: #a8d8ea;
      margin-right: 0.5rem;
    }
    
    input, select {
      border: none;
      outline: none;
      width: 100%;
      background: transparent;
      color: #6c757d;
      font-size: 0.95rem;
    }
  }

  /* 📱 MÓVIL */
  @media (max-width: 767px) {
    flex-direction: column;
    gap: 0.8rem;
    
    .search-box, .filter-box {
      min-width: 100%;
      padding: 0.4rem 0.8rem;
      
      input, select {
        font-size: 0.85rem;
      }
    }
  }

  /* 📱 TABLET */
  @media (min-width: 768px) and (max-width: 1024px) {
    .search-box, .filter-box {
      min-width: 200px;
      
      input, select {
        font-size: 0.9rem;
      }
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

  /* 📱 MÓVIL */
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
      padding: 0.5rem 0.8rem !important;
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
    
    td:last-child {
      flex-direction: column;
      align-items: stretch !important;
      gap: 0.3rem;
      
      .acciones {
        display: flex !important;
        justify-content: center !important;
        width: 100%;
        
        button {
          width: 100%;
          justify-content: center;
        }
      }
    }
  }

  /* 📱 TABLET */
  @media (min-width: 768px) and (max-width: 1024px) {
    th, td {
      padding: 8px 10px !important;
      font-size: 0.85rem !important;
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

  /* 📱 MÓVIL */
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

  /* 📱 MÓVIL */
  @media (max-width: 767px) {
    padding: 6px 10px;
    font-size: 12px;
    gap: 3px;
    
    svg {
      font-size: 12px;
    }
  }
`;

const BotonVer = styled(BotonBase)`
  background: #a8d8ea;
  color: #2c3e50;
  
  &:hover {
    background: #97c7d9;
  }
`;

const EstadoBadge = styled.span`
  padding: 5px 10px;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
  background: ${props => 
    props.estado === 'Confirmada' ? '#c7f5d9' : 
    props.estado === 'Pendiente' ? '#f8e58c' : 
    '#f5b5b5'};
  color: ${props => 
    props.estado === 'Confirmada' ? '#2e7d32' : 
    props.estado === 'Pendiente' ? '#8a6d3b' : 
    '#a94442'};
`;

const MensajeAlerta = styled.div`
  padding: 0.5rem;
  
  h4 {
    margin: 0 0 1rem 0;
    color: #5d5d5d;
    font-weight: 500;
    text-align: center;
  }
`;

const DetalleItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  padding: 0.3rem 0;
  border-bottom: 1px solid #f0f0f0;
  
  span:first-child {
    font-weight: 500;
    color: #6c757d;
  }
  
  span:last-child {
    color: #5d5d5d;
  }

  /* 📱 MÓVIL */
  @media (max-width: 767px) {
    flex-direction: column;
    gap: 0.2rem;
    padding: 0.5rem 0;
    
    span:first-child {
      font-size: 0.8rem;
    }
    
    span:last-child {
      font-size: 0.9rem;
      word-break: break-word;
    }
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(5px);
  padding: 1rem;

  /* 📱 MÓVIL */
  @media (max-width: 767px) {
    padding: 0.5rem;
    align-items: flex-end;
  }
`;

const ModalContainer = styled.div`
  background: white;
  border-radius: 15px;
  width: 90%;
  max-width: 600px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  animation: fadeIn 0.3s ease-out;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* 📱 MÓVIL */
  @media (max-width: 767px) {
    width: 100%;
    max-height: 90vh;
    border-radius: 15px 15px 0 0;
    animation: slideUp 0.3s ease-out;
  }

  @keyframes slideUp {
    from { opacity: 0; transform: translateY(100%); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const ModalHeader = styled.div`
  padding: 1.5rem;
  background: #a8d8ea;
  color: #2c3e50;
  
  h3 {
    margin: 0;
    font-weight: 500;
    font-size: 1.1rem;
  }

  /* 📱 MÓVIL */
  @media (max-width: 767px) {
    padding: 1rem;
    
    h3 {
      font-size: 0.95rem;
    }
  }
`;

const ModalBody = styled.div`
  padding: 1.5rem;
  max-height: 60vh;
  overflow-y: auto;

  /* 📱 MÓVIL */
  @media (max-width: 767px) {
    padding: 1rem;
    max-height: 50vh;
  }
`;

const ModalFooter = styled.div`
  padding: 1rem 1.5rem;
  display: flex;
  justify-content: flex-end;
  border-top: 1px solid #f0f0f0;

  /* 📱 MÓVIL */
  @media (max-width: 767px) {
    padding: 0.8rem 1rem;
  }
`;

const BotonVolver = styled.button`
  padding: 0.6rem 1.2rem;
  background: #a8d8ea;
  color: #2c3e50;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
  
  &:hover {
    background: #97c7d9;
    transform: translateY(-2px);
  }

  /* 📱 MÓVIL */
  @media (max-width: 767px) {
    padding: 0.5rem 1rem;
    font-size: 0.85rem;
    width: 100%;
  }
`;


export default ReservasLineas;