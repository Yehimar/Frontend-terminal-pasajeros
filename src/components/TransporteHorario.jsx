import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { data } from 'react-router-dom';



export default function TransporteHorarios() {


    const [idTransporte, setIdTransporte] = useState(0);
    const [idHorario, setIdHorario] = useState(0);
    const [id, setId] = useState('');
    const [listTransporteHorario, setListTransporteHorario] = useState([]);
    const [listTransporte, setListTransporte] = useState([]);
    const [listHorario, setListHorario] = useState([]);
    const [editar, setEditar] = useState(false);

    const addTransporteHorario = async () => {
      if (!idTransporte || !idHorario) {
        toast.error("Por favor selecciona un transporte y un horario antes de registrar.");
        return;
      }
    
      try {
        await axios.post('https://backend-terminal-pasajeros.onrender.com/create/transporteHorario', {
          id_transporte: idTransporte,
          id_horario: idHorario,
        }); 
        resetear();
        getTransporteHorario();
        toast.success('Registro exitoso!');
      } catch (error) {
        console.error("Error al registrar transporte_horario:", error);
        alert('Error al registrar el transporte_horario');
      }
    };

    const datosCompletos = idTransporte && idHorario;

    const updateTransporteHorario = async () => {
        try {
            await axios.put('https://backend-terminal-pasajeros.onrender.com/update/transporteHorario', {
                id_trasnporte_horario: id,
                id_transporte: idTransporte,
                id_horario: idHorario
            });
            resetear();
            getTransporteHorario();
            toast.success('El transporte_horario ha sido actualizado!')
        } catch (error) {
            console.error("Error al actualizar transporte_horario:", error);
            alert('Error al actualizar el transporte_horario');
        }
    }
    const deleteTransporteHorario = async (id) => {
        try {
            await axios.delete(`https://backend-terminal-pasajeros.onrender.com/delete/transporteHorario/${id}`);
            toast.success('El transporte_Horario ha sido eliminado')
            resetear();
            getTransporteHorario();
        } catch (error) {
            console.error("Error al eliminar transporte_Horario:", error);
        }
    };
    const update = (tra) => {
        setEditar(true);
        setId(tra.id_trasnporte_horario); 
        setIdTransporte(tra.id_transporte)
        setIdHorario(tra.id_horario)
      };

    const getTransporteHorario = async () => {
        axios.get('https://backend-terminal-pasajeros.onrender.com/transporte_horario').then((response) => {
            setListTransporteHorario(response.data);
        });
    };

    
    useEffect(() => {
        getTransporteHorario();
    }, []);
    
    const getTransporte = async () => {
      axios.get('https://backend-terminal-pasajeros.onrender.com/transporte').then((response) => {
          setListTransporte(response.data);
      });
  }; 

  const getHorario = async () => {
    axios.get('https://backend-terminal-pasajeros.onrender.com/horario').then((response) => {
        setListHorario(response.data);
    });
};

  useEffect(() => {
  getTransporte();
  getHorario();}, []);

    const resetear = () => {
        setId('');
        setIdTransporte('');
        setIdHorario('');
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
                  addTransporteHorario(); 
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
                              <h4>¿Seguro que quieres eliminar el transporte_horario?</h4>
                              <p>¿Desea confirmar la canelacion con el datos seleccionado?</p>
                              <div className="botones-alerta">
                                <button onClick={() => {
                                  toast.dismiss();
                                  deleteTransporteHorario(id);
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

  return<>

        

  <Section>


    <div className="container">
  <div className="datos">
    
    </div>

    <div className="card text-center">
        <div classname="card-header">
            Administrar Transporte_Horario
        </div>
        <div className="card-body">
        <div className="input-group mb-3">
    <span className="input-group-text" id="basic-addon1">Id</span>
    <input disabled type="number" value={id} className="form-control" placeholder="id" aria-label="Username" aria-describedby="basic-addon1" />
    </div>

    <div className="input-group mb-3">
  <span className="input-group-text" id="basic-addon1">Id_transporte:</span>
  <select 
    value={idTransporte} 
    onChange={(e) => setIdTransporte(e.target.value)} 
    className="form-control"
  >
    <option value="">Selecciona el id del transporte</option>
    {listTransporte.map((transporte) => (
      <option key={transporte.id_transporte} value={transporte.id_transporte}>
        {transporte.id_transporte} - {transporte.tipo_transporte} - {transporte.placa}
      </option>
    ))}
  </select>
</div>

<div className="input-group mb-3">
  <span className="input-group-text" id="basic-addon1">Id_horario:</span>
  <select 
    value={idHorario} 
    onChange={(e) => setIdHorario(e.target.value)} 
    className="form-control"
  >
    <option value="">Selecciona el id del horario</option>
    {listHorario.map((horario) => (
      <option key={horario.id_horario} value={horario.id_horario}>
        {horario.id_horario} - {horario.hora_salida} - {horario.destino}
      </option>
    ))}
  </select>
</div>


        </div>
        <div class="card-footer text-body-secondary">
            {editar ?
            <div>
                <button disabled = {!datosCompletos} type="button" onClick={updateTransporteHorario} className="btn btn-info m-2">Modificar</button> 
                <button type="button" onClick={resetear} className="btn btn-warning m-2">cancelar</button> 
            </div>
            : <button disabled = {!datosCompletos} className='btn btn-success' onClick={() => confirmarRegistro()}><span>Registrar</span></button>}
        </div>
        </div>


        <table class="table table-striped">

        <thead>
    <tr>
      <th scope="col">Id</th>
      <th scope="col">Id_transporte</th>
      <th scope="col">Id_Horario</th>
    </tr>
  </thead>
  <tbody>


     
  {listTransporteHorario.map((transporte, index) => {
  return (
    <tr key={transporte.id_trasnporte_horario}>
      <th scope="row">{transporte.id_trasnporte_horario}</th>
      <td>{transporte.id_transporte}</td>
      <td>{transporte.id_horario}</td>
    
      <td>
        <div className="btn-group" role="group" aria-label="Basic example">
          <button type="button" onClick={() => { update(transporte) }} className="btn btn-info">Modificar</button>
          <button type="button" onClick={() => confirmarEliminacion(transporte.id_trasnporte_horario)} className="btn btn-danger">Eliminar</button>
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


