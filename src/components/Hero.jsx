import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import terminal from '../assets/terminal2.png';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import { useAuth } from '../auth/AuthProvider';

export default function Hero({ setReservas, editingReserva, setEditingReserva }) {

  const [rutas, setRutas] = useState([]);
  const [horarios, setHorarios] = useState([]);
  const [transportes, setTransportes] = useState([]);
  const [selectedRuta, setSelectedRuta] = useState('');
  const [selectedHorario, setSelectedHorario] = useState('');
  const [selectedTransporte, setSelectedTransporte] = useState('');
  const [fechaAsignacion, setFechaAsignacion] = useState('');
  const [modoEdicion, setModoEdicion] = useState(false);
  const auth = useAuth();

  const formatearDuracion = (duracion) => {
    if (!duracion) return '';
  
    const [horas, minutos, segundos] = duracion.split(':').map(Number);
  
    let partes = [];
    if (horas > 0) partes.push(`${horas} ${horas === 1 ? 'hora' : 'horas'}`);
    if (minutos > 0) partes.push(`${minutos} ${minutos === 1 ? 'minuto' : 'minutos'}`);
    if (horas === 0 && minutos === 0) partes.push(`${segundos} segundos`);
  
    return partes.join(' y ');
  };
  
  

  useEffect(() => {
    const fetchRutas = async () => {
      try {
        const response = await axios.get('https://backend-terminal-pasajeros.onrender.com/rutas');
        setRutas(response.data);
      } catch (error) {
        console.error('Error al cargar las rutas:', error);
        toast.error(`Error al cargar las rutas: ${error.response?.data?.error || error.message}`);
      }
    };
    fetchRutas();
  }, []);


  useEffect(() => {
    if (selectedRuta) {
      const fetchHorarios = async () => {
        try {
          const response = await axios.get(`https://backend-terminal-pasajeros.onrender.com/horarios/${selectedRuta}`);
          setHorarios(response.data);
          setSelectedHorario('');
          setTransportes([]);
        } catch (error) {
          toast.error('Error al cargar los horarios');
        }
      };
      fetchHorarios();
    }
  }, [selectedRuta]);


  useEffect(() => {
    if (selectedHorario) {
      const fetchTransportes = async () => {
        try {
          const response = await axios.get(`https://backend-terminal-pasajeros.onrender.com/transportes/${selectedHorario}`);
          setTransportes(response.data);
          setSelectedTransporte('');
        } catch (error) {
          toast.error('Error al cargar los transportes');
        }
      };
      fetchTransportes();
    }
  }, [selectedHorario]);
  

  useEffect(() => {
    if (editingReserva) {
      const esNuevo = editingReserva.modo === 'nueva';
      setModoEdicion(!esNuevo);
      setSelectedRuta(editingReserva.id_ruta || '');
      setFechaAsignacion(editingReserva.fecha_reserva || '');
    }
  }, [editingReserva]);

  const handleReservar = async () => {
    if (!selectedRuta || !selectedHorario || !selectedTransporte || !fechaAsignacion) {
      toast.warning('Por favor complete todos los campos');
      return;
    }
  
    try {
      const token = auth.accessToken; 
  
      if (modoEdicion) {
        if (!editingReserva?.id_asignacion) {
          throw new Error('Falta información de la reserva a modificar');
        }
        await axios.put(`https://backend-terminal-pasajeros.onrender.com/asignaciones/${editingReserva.id_asignacion}`, {
          id_ruta: selectedRuta,
          id_horario: selectedHorario,
          id_transporte: selectedTransporte,
          fecha_reserva: fechaAsignacion
        }, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
  
        const updatedReservas = await axios.get('https://backend-terminal-pasajeros.onrender.com/reservas/usuario', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        setReservas(updatedReservas.data);
  
        toast.success('¡Reserva actualizada con éxito!');
  
        setSelectedRuta('');
        setSelectedHorario('');
        setSelectedTransporte('');
        setFechaAsignacion('');
        setHorarios([]);
        setTransportes([]);
        setModoEdicion(false);
        setEditingReserva(null);
      } else {
        await axios.post('https://backend-terminal-pasajeros.onrender.com/asignaciones', {
          id_ruta: selectedRuta,
          id_horario: selectedHorario,
          id_transporte: selectedTransporte,
          fecha_reserva: fechaAsignacion
        },  {
          headers: {
            'Authorization': `Bearer ${token}`
          }}
        
      );
  
       
      const updatedReservas = await axios.get('https://backend-terminal-pasajeros.onrender.com/reservas/usuario', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
        setReservas(updatedReservas.data);
        toast.success('¡Reserva realizada con éxito!');
  
        setSelectedRuta('');
        setSelectedHorario('');
        setSelectedTransporte('');
        setFechaAsignacion('');
        setHorarios([]);
        setTransportes([]);
      }
    }  catch (error) {
      if (error.response?.status === 401) {
        toast.error('Sesión expirada, por favor inicie sesión nuevamente');
        auth.logout();
      } else {
        toast.error(error.response?.data?.error || 'Error al realizar la operación');
      }
    }
  };


  const confirmarReserva = (id) => {
      toast.info(
        <MensajeAlerta>
          <h4>¿Confirmar Reserva?</h4>
          <p>¿Desea confirmar la reserva con los datos seleccionados?</p>
          <div className="botones-alerta">
            <button onClick={() => {
              toast.dismiss();
              handleReservar(); 
            }}>
              Confirmar
            </button>
            <button onClick={() => toast.dismiss()}>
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
        className: 'toast-alerta'
      }
    );
  };

  return   <>
  <Section id="hero">
    <div className="background">
      <img src={terminal} alt="" />
    </div>
    <div className="content">
      <div className="title">
        <h1>Reserva tus viajes con anticipación</h1>
        <p>Terminal de Pasajeros Alí Primera. ¡Conectando destinos, uniendo corazones!</p>
      </div>
      <div className="search">
        <div className="container">
          <label>Selecciona tu ruta</label>
          <select 
            value={selectedRuta}
            onChange={(e) => setSelectedRuta(e.target.value)}
          >
            <option value="">-- Seleccione una ruta --</option>
            {rutas.map(ruta => (
              <option key={ruta.id_ruta} value={ruta.id_ruta}>
                {ruta.destino} - ${ruta.precio} - Duracion viaje: {formatearDuracion(ruta.duracion_estimada)}
              </option>
            ))}
          </select>
        </div>

        <div className="container">
          <label>Selecciona tu horario</label>
          <select
            value={selectedHorario}
            onChange={(e) => setSelectedHorario(e.target.value)}
            disabled={!selectedRuta}
          >
            <option value="">-- Seleccione un horario --</option>
            {horarios.map(horario => (
            <option key={horario.id_horario} value={horario.id_horario}>
              {horario.hora_salida} 
            </option>
                ))}
          </select>
        </div>

        <div className="container">
          <label>Transportes disponibles</label>
          <select
            value={selectedTransporte}
            onChange={(e) => setSelectedTransporte(e.target.value)}
            disabled={!selectedHorario}
          >
            <option value="">-- Seleccione un transporte --</option>
            {transportes.map(transporte => (
              <option key={transporte.id_transporte} value={transporte.id_transporte}>
                {transporte.tipo_transporte} - {transporte.placa} (Capacidad: {transporte.capacidad_pasajeros})
              </option>
            ))}
          </select>
        </div>

        <div className="container">
          <label>Fecha de viaje</label>
          <input
            type="date"
            value={fechaAsignacion}
            onChange={(e) => setFechaAsignacion(e.target.value)}
            min={new Date().toISOString().split('T')[0]} 
            max={new Date(new Date().setMonth(new Date().getMonth() + 2)).toISOString().split("T")[0]}
            disabled={!selectedTransporte}
          />
        </div>

        <button onClick={confirmarReserva}>
        {modoEdicion ? 'Actualizar Reserva' : 'Reservar'}
          <div className="arrow-wrapper">
            <div className="arrow"></div>
          </div>
        </button>
      </div>
    </div>
  </Section>

  <ToastContainer
    position="top-center"
    autoClose={5000}
    hideProgressBar={false}
    newestOnTop={false}
    closeOnClick
    rtl={false}
    pauseOnFocusLoss
    draggable
    pauseOnHover
    theme="light"
  />
</>
}

const Section = styled.section`
  position: relative;
  margin-top: 1rem;
  width: 100%;
  height: auto;
  min-height: 100vh;
  
  .background {
    height: 100%;
    img {
      width: 100%;
      filter: brightness(40%);
      border-radius: 10px;
      object-fit: cover;
    }
  }
  
  .content {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    z-index: 3;
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    padding: 2rem 1rem;
    
    .title {
      color: white;
      h1 {
        font-size: 2rem;
        letter-spacing: 0.2rem;
      }
      p {
        text-align: center;
        padding: 0 30vw;
        margin-top: 0.5rem;
        font-size: 1.2rem;
      }
    }

    .search {
      display: flex;
      flex-wrap: wrap;
      background-color: #ffffffce;
      padding: 0.8rem;
      border-radius: 0.5rem;
      justify-content: center;
      width: 100%;
      max-width: 1200px;
      
      .container {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 0.5rem;
        margin: 0 0.5rem;
        flex: 1;
        min-width: 200px;
        
        label {
          font-size: 1rem;
          font-weight: 500;
          color: #4385f7;
          letter-spacing: 0.1rem;
          width: 100%;
          text-align: left;
        }
        
        input {
          padding: 0.5rem;
          border-radius: 0.5rem;
          border: none;
          outline: none;
          width: 100%;
        }
      }
      
      select {
        padding: 0.5rem;
        border-radius: 8px;
        border: 1px solid #e2e8f0;
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: normal;
        outline: none;
        width: 100%;
        background: white;
        cursor: pointer;
        font-size: 0.9rem;
        color: #4a5568;
        transition: all 0.3s ease;
        appearance: none;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%234385f7' viewBox='0 0 16 16'%3E%3Cpath d='M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 0.7rem center;
        background-size: 12px;

        &:focus {
          border-color: #4385f7;
          box-shadow: 0 0 0 2px rgba(66, 153, 225, 0.2);
        }

        &:disabled {
          background-color: #f8fafc;
          color: #cbd5e0;
          cursor: not-allowed;
        }
      }

      input[type="date"] {
        padding: 0.5rem;
        border-radius: 8px;
        border: 1px solid #e2e8f0;
        outline: none;
        width: 100%;
        background: white;
        cursor: pointer;
        font-size: 0.9rem;
        color: #4a5568;
        
        &:focus {
          border-color: #4385f7;
          box-shadow: 0 0 0 2px rgba(66, 153, 225, 0.2);
        }
        
        &:disabled {
          background-color: #f8fafc;
          color: #cbd5e0;
          cursor: not-allowed;
        }
      }
    }

    button {
      --primary-color: rgb(65, 56, 238);
      --secondary-color: #fff;
      --hover-color: #111;
      --arrow-width: 10px;
      --arrow-stroke: 2px;
      box-sizing: border-box;
      border: 0;
      border-radius: 20px;
      color: var(--secondary-color);
      padding: 0.5em 1.1em;
      background: var(--primary-color);
      display: flex;
      transition: 0.2s background;
      align-items: center;
      gap: 0.6em;
      font-weight: bold;
      cursor: pointer;
      margin-top: 0.5rem;

      .arrow-wrapper {
        display: flex;
        justify-content: center;
        align-items: center;
      }

      .arrow {
        margin-top: 1px;
        width: var(--arrow-width);
        background: var(--primary-color);
        height: var(--arrow-stroke);
        position: relative;
        transition: 0.2s;
      }

      .arrow::before {
        content: "";
        box-sizing: border-box;
        position: absolute;
        border: solid var(--secondary-color);
        border-width: 0 var(--arrow-stroke) var(--arrow-stroke) 0;
        display: inline-block;
        top: -3px;
        right: 3px;
        transition: 0.2s;
        padding: 3px;
        transform: rotate(-45deg);
      }

      &:hover {
        background-color: var(--hover-color);
      }

      &:hover .arrow {
        background: var(--secondary-color);
      }

      &:hover .arrow:before {
        right: 0;
      }
    }
  }

  /* 📱 MÓVIL */
  @media (max-width: 767px) {
    min-height: auto;
    
    .content {
      position: relative;
      padding: 1rem 0.5rem;
      
      .title {
        h1 {
          font-size: 1.2rem;
          letter-spacing: 0.1rem;
        }
        p {
          padding: 0 0.5rem;
          font-size: 0.9rem;
        }
      }
      
      .search {
        flex-direction: column;
        padding: 1rem;
        gap: 0.8rem;
        width: 100%;
        
        .container {
          min-width: 100%;
          margin: 0;
          width: 100%;
          
          label {
            font-size: 0.8rem;
          }
          
          select, input {
            font-size: 14px !important;
            width: 100%;
          }
        }
        
        button {
          width: 100%;
          justify-content: center;
          padding: 0.8rem;
          font-size: 1rem;
        }
      }
    }
    
    .background {
      img {
        height: 100vh;
        object-fit: cover;
        border-radius: 0;
      }
    }
  }

  /* 📱 TABLET */
  @media (min-width: 768px) and (max-width: 1024px) {
    .content {
      .title {
        h1 {
          font-size: 1.6rem;
        }
        p {
          padding: 0 10vw;
          font-size: 1rem;
        }
      }
      
      .search {
        flex-wrap: wrap;
        padding: 1rem;
        
        .container {
          min-width: 180px;
          flex: 1 1 calc(50% - 1rem);
        }
      }
    }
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