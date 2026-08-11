import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import Swal from 'sweetalert2';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



export default function Horarios() {


    const [horaSalida, setHoraSalida] = useState('');
    const [idRuta, setIdRuta] = useState(0);
    const [id, setId] = useState('');
    const [listHorario, setListHorario] = useState([]);
    const [listRutas, setListRutas] = useState([]);
    const [editar, setEditar] = useState(false);

    const addHorario = async () => {
        try {
            await axios.post('https://backend-terminal-pasajeros.onrender.com/create/horario', {
                hora_salida: horaSalida,
                id_ruta: idRuta,
            }); 
            resetear();
            getHorario();
            toast.success('registro exitoso')
        } catch (error) {
            console.error("Error al registrar horario:", error);
            alert('Error al registrar la ruta');
        }
    }
    const datosCompletos = idRuta && horaSalida;

    const updateHorario = async () => {
        try {
            await axios.put('https://backend-terminal-pasajeros.onrender.com/update/horario', {
                id_horario: id,
                hora_salida: horaSalida,
                id_ruta: idRuta,
            });
            toast.success('Horario actualizado!')
            resetear();
            getHorario();
        } catch (error) {
            console.error("Error al actualizar horario:", error);
            toast.error(error.response?.data?.error || 'Error al realizar la operación');
        }
    }
    const deleteHorario = async (id) => {
        try {
            await axios.delete(`https://backend-terminal-pasajeros.onrender.com/delete/horario/${id}`);
            toast.success('Horario eliminado!')
            resetear();
            getHorario();
        } catch (error) {
            console.error("Error al eliminar horario:", error);
            Swal.fire({
                icon: "error",
                title: "Error al eliminar el horario",
                text: error.message,
            });
        }
    };
    const update = (ho) => {
        setEditar(true);
        setId(ho.id_horario); 
        setHoraSalida(ho.hora_salida); 
        setIdRuta(ho.id_ruta); 
      };

    const getHorario = async () => {
        axios.get('https://backend-terminal-pasajeros.onrender.com/horario').then((response) => {
            setListHorario(response.data);
        });
    };

    const getRuta = async () => {
      axios.get('https://backend-terminal-pasajeros.onrender.com/rutas').then((response) => {
          setListRutas(response.data);
      });
  };

    
    useEffect(() => {
        getHorario();
        getRuta();
    }, []); 

    const resetear = () => {
        setId('');
        setHoraSalida('');
        setIdRuta(0);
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
                      addHorario(); 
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
                                  <h4>¿Seguro que quieres eliminar este horario?</h4>
                                  <p>¿Desea confirmar la canelacion con el datos seleccionado?</p>
                                  <div className="botones-alerta">
                                    <button onClick={() => {
                                      toast.dismiss();
                                      deleteHorario(id);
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
            Administrar horarios
        </div>
        <div className="card-body">
        <div className="input-group mb-3">
    <span className="input-group-text" id="basic-addon1">Id</span>
    <input disabled type="number" value={id} className="form-control" placeholder="id" aria-label="Username" aria-describedby="basic-addon1" />
    </div>

    <div className="input-group mb-3">
    <span className="input-group-text" id="basic-addon1">Hora salida</span>
    <input type="text" value={horaSalida} className="form-control" onChange={(e)=>{setHoraSalida(e.target.value)}} placeholder="00:00:00" aria-label="Username" aria-describedby="basic-addon1" />
    </div>

    <div className="input-group mb-3">
  <span className="input-group-text" id="basic-addon1">Id_ruta:</span>
  <select 
    value={idRuta} 
    onChange={(e) => setIdRuta(e.target.value)} 
    className="form-control"
  >
    <option value="">Selecciona el id de la ruta</option>
    {listRutas.map((rutas) => (
     <option key={rutas.id_ruta} value={rutas.id_ruta}>
      {rutas.id_ruta} - {rutas.destino}
     </option>
    ))}
  </select>
</div>

        </div>
        <div class="card-footer text-body-secondary">
            {editar ?
            <div>
                <button disabled = {!datosCompletos} type="button" onClick={updateHorario} className="btn btn-info m-2">Modificar</button> 
                <button type="button" onClick={resetear} className="btn btn-warning m-2">cancelar</button> 
            </div>
            : <button disabled = {!datosCompletos} className='btn btn-success' onClick={()=>{confirmarRegistro()}}><span>Registrar</span></button>}
        </div>
        </div>


        <table class="table table-striped">

        <thead>
    <tr>
      <th scope="col">Id</th>
      <th scope="col">Hora salida</th>
      <th scope="col">Id_ruta</th>
      

    </tr>
  </thead>
  <tbody>


     
  {listHorario.map((horario, index) => {
  return (
    <tr key={horario.id_horario}>
      <th scope="row">{horario.id_horario}</th>
      <td>{horario.hora_salida}</td>
      <td>{horario.id_ruta}</td>
      <td>
        <div className="btn-group" role="group" aria-label="Basic example">
          <button type="button" onClick={() => { update(horario) }} className="btn btn-info">Modificar</button>
          <button type="button" onClick={() => confirmarEliminacion(horario.id_horario)} className="btn btn-danger">Eliminar</button>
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
    padding: 1rem;

    .datos {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 100%;
        gap: 10px;
        margin: 20px;
    }

    .table-responsive-wrap {
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        margin: 1.5rem 0;
        border-radius: 10px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    }


    @media (max-width: 767px) {
        padding: 0.5rem;
        
        .card {
            margin-bottom: 1rem;
        }
        
        .card-header {
            font-size: 1rem;
            padding: 0.5rem;
        }
        
        .card-body {
            padding: 0.5rem;
        }
        
        .input-group {
            flex-wrap: wrap;
            
            .input-group-text {
                font-size: 0.8rem;
                padding: 0.3rem 0.5rem;
                min-width: 80px;
            }
            
            .form-control {
                font-size: 0.85rem;
                padding: 0.3rem 0.5rem;
            }
        }
        
        .card-footer {
            padding: 0.5rem;
            
            .btn {
                font-size: 0.85rem;
                padding: 0.3rem 0.8rem;
                width: 100%;
                margin: 0.2rem 0 !important;
            }
            
            div {
                display: flex;
                flex-direction: column;
                gap: 0.3rem;
            }
        }
        
        .table-responsive-wrap {
            overflow-x: visible;
            margin: 1rem 0;
        }
        
        .table {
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
                
                .btn-group {
                    display: flex;
                    gap: 0.3rem;
                    width: 100%;
                    
                    .btn {
                        flex: 1;
                        font-size: 0.75rem;
                        padding: 0.3rem;
                    }
                }
            }
        }
    }

    @media (min-width: 768px) and (max-width: 1024px) {
        padding: 1rem;
        
        .input-group {
            .input-group-text {
                font-size: 0.9rem;
                min-width: 100px;
            }
            
            .form-control {
                font-size: 0.9rem;
            }
        }
        
        .table {
            font-size: 0.85rem;
            
            th, td {
                padding: 0.5rem !important;
            }
            
            .btn-group .btn {
                font-size: 0.75rem;
                padding: 0.2rem 0.5rem;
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

