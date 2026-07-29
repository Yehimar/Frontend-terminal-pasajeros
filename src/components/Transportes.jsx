import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



export default function Horarios() {


    const [tipoTrasnporte, setTipoTransporte] = useState('');
    const [placa, setPlaca] = useState('');
    const [capacidad, setCapacidad] = useState(0);
    const [estado, setEstado] = useState('');
    const [id, setId] = useState('');
    const [listTransporte, setListTransporte] = useState([]);
    const [editar, setEditar] = useState(false);

    const addTransporte = async () => {
        try {
            await axios.post('https://backend-terminal-pasajeros.onrender.com/create/transporte', {
                tipo_transporte: tipoTrasnporte,
                placa: placa,
                capacidad_pasajeros: capacidad,
                estado: estado
            }); 
            resetear();
            getTransporte();
            toast.success('Registro exitoso!')
        } catch (error) {
            console.error("Error al registrar transporte:", error);
            alert('Error al registrar el transporte');
        }
    }

    const updateTransporte = async () => {
        try {
            await axios.put('https://backend-terminal-pasajeros.onrender.com/update/transporte', {
                id_transporte: id,
                tipo_transporte: tipoTrasnporte,
                placa: placa,
                capacidad_pasajeros: capacidad,
                estado: estado
            });
            resetear();
            getTransporte();
            toast.success('El transporte ha sido actualizado!')
        } catch (error) {
            console.error("Error al actualizar transporte:", error);
            alert('Error al actualizar el transporte');
        }
    }
    const deleteTransporte = async (id) => {
        try {
            await axios.delete(`https://backend-terminal-pasajeros.onrender.com/delete/transporte/${id}`);
            toast.success('El transporte ha sido eliminado')
            resetear();
            getTransporte();
        } catch (error) {
            console.error("Error al eliminar transporte:", error);
        }
    };
    const update = (tra) => {
        setEditar(true);
        setId(tra.id_transporte); 
        setTipoTransporte(tra.tipo_transporte);
        setPlaca(tra.placa);
        setCapacidad(tra.capacidad_pasajeros);
        setEstado(tra.estado);
      };

    const getTransporte = async () => {
        axios.get('https://backend-terminal-pasajeros.onrender.com/transporte').then((response) => {
            setListTransporte(response.data);
        });
    };

    
    useEffect(() => {
        getTransporte();
    }, []); 

    const resetear = () => {
        setId('');
        setTipoTransporte('');
        setPlaca('');
        setCapacidad(0);
        setEstado('');
        setEditar(false);
    }

    const confirmarRegistro = (id) => {
          toast.info(
            <MensajeAlerta>
              <h4>¿Confirmar registro?</h4>
              <p>¿Desea confirmar el registro en la base de datos?</p>
              <div className="botones-alerta">
                <button onClick={() => {
                  toast.dismiss();
                  addTransporte(); 
                }}>
                  Confirmar
                </button>
                <button onClick={() =>{ 
                  toast.dismiss()
                  resetear();
                  }}>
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

      const confirmarEliminacion = (id) => {
                          toast.info(
                            <MensajeAlerta>
                              <h4>¿Seguro que quieres eliminar el transporte?</h4>
                              <p>¿Desea confirmar la canelacion con el datos seleccionado?</p>
                              <div className="botones-alerta">
                                <button onClick={() => {
                                  toast.dismiss();
                                  deleteTransporte(id);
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

                      const datosCompletos = tipoTrasnporte && placa && capacidad && estado;
  return<>

        

  <Section>


    <div className="container">
  <div className="datos">
    
    </div>

    <div className="card text-center">
        <div classname="card-header">
            Administrar transportes
        </div>
        <div className="card-body">
        <div className="input-group mb-3">
    <span className="input-group-text" id="basic-addon1">Id</span>
    <input disabled type="number" value={id} className="form-control" placeholder="id" aria-label="Username" aria-describedby="basic-addon1" />
    </div>

    <div className="input-group mb-3">
    <span className="input-group-text" id="basic-addon1">Tipo transporte:</span>
    <select 
        value={tipoTrasnporte} 
        onChange={(e) => setTipoTransporte(e.target.value)} 
        className="form-control"
    >
        <option value="">Selecciona el tipo de transporte</option>
        <option value="minibus">Minibus</option>
        <option value="autocar">AutoCar</option>
    </select>
</div>

    <div className="input-group mb-3">
    <span className="input-group-text" id="basic-addon1">placa</span>
    <input type="text" value={placa} onChange={(e)=>{setPlaca(e.target.value)}} className="form-control" placeholder="placa de la linea" aria-label="Username" aria-describedby="basic-addon1" />
    </div>

    <div className="input-group mb-3">
    <span className="input-group-text" id="basic-addon1">Capacidad de pasajeros</span>
    <input type="text" value={capacidad} onChange={(e)=>{setCapacidad(e.target.value)}} className="form-control" placeholder="capacidad de pasajeros" aria-label="Username" aria-describedby="basic-addon1" />
    </div>

    <div className="input-group mb-3">
    <span className="input-group-text" id="basic-addon1">Tipo transporte:</span>
    <select 
        value={estado} 
        onChange={(e) => setEstado(e.target.value)} 
        className="form-control"
    >
        <option value="">Selecciona el estado del transporte</option>
        <option value="1">Activo</option>
        <option value="0">Inactivo</option>
    </select>
</div>

        </div>
        <div class="card-footer text-body-secondary">
            {editar ?
            <div>
                <button disabled = {!datosCompletos} type="button" onClick={updateTransporte} className="btn btn-info m-2">Modificar</button> 
                <button type="button" onClick={resetear} className="btn btn-warning m-2">cancelar</button> 
            </div>
            : <button disabled = {!datosCompletos} className='btn btn-success' onClick={() => confirmarRegistro()}><span>Registrar</span></button>}
        </div>
        </div>


        <table class="table table-striped">

        <thead>
    <tr>
      <th scope="col">Id</th>
      <th scope="col">Tipo de transporte</th>
      <th scope="col">Placa</th>
      <th scope="col">Capacidad pasajeros</th>
      <th scope="col">Estado</th>
    </tr>
  </thead>
  <tbody>


     
  {listTransporte.map((transporte, index) => {
  return (
    <tr key={transporte.id_transporte}>
      <th scope="row">{transporte.id_transporte}</th>
      <td>{transporte.tipo_transporte}</td>
      <td>{transporte.placa}</td>
      <td>{transporte.capacidad_pasajeros}</td>
      <td>{transporte.estado}</td>
    
      <td>
        <div className="btn-group" role="group" aria-label="Basic example">
          <button type="button" onClick={() => { update(transporte) }} className="btn btn-info">Modificar</button>
          <button type="button" onClick={() => confirmarEliminacion(transporte.id_transporte)} className="btn btn-danger">Eliminar</button>
        </div>
      </td>
    </tr>
  );
})}

  </tbody>
        </table>
        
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
    .datos{
        display: flex;
        flex-direction: column;
        justyfy-content: center;
        align-items: center;
        withh: 100%;
        gap: 10px;
        margin: 20px;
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


