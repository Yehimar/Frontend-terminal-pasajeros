import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import Swal from 'sweetalert2';
import Navbar from './Navbar';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



export default function Rutas() {

  

    const [active, setActive] = useState(1);

    const [origen, setOrigen] = useState('Punto Fijo');
    const [destino, setDestino] = useState('');
    const [duracion, setDuracion] = useState('');
    const [distancia, setDistancia] = useState('');
    const [precio, setPrecio] = useState(0);
    const [tipo, setTipo] = useState(''); 
    const [id, setId] = useState('');
    const [listRutas, setListRutas] = useState([]);
    const [editar, setEditar] = useState(false);

    const addRuta = async () => {
        try {
            await axios.post('https://backend-terminal-pasajeros.onrender.com/create', {
                destino: destino,
                duracion: duracion, 
                distancia: distancia,
                precio: precio,
                tipo: tipo
            }); 
            resetear();
            getRuta();
            toast.success('Registro exitoso')
        } catch (error) {
            console.error("Error al registrar ruta:", error);
            alert('Error al registrar la ruta');
        }

        
    }
    const updateRuta = async () => {
        try {
            await axios.put('https://backend-terminal-pasajeros.onrender.com/update', {
                id: id,
                origen: origen,
                destino: destino,
                duracion: duracion,
                distancia: distancia,
                precio: precio,
                tipo: tipo
            });
            resetear();
            getRuta();
            toast.success('Ruta modificada correctamente');
        } catch (error) {
            console.error("Error al actualizar ruta:", error);
            alert('Error al actualizar la ruta');
        }
    }
    const deleteRuta = async (id) => {
        try {
            await axios.delete(`https://backend-terminal-pasajeros.onrender.com/delete/${id}`);
            toast.success('Ruta eliminada correctamente');
            resetear();
            getRuta();
        } catch (error) {
            console.error("Error al eliminar ruta:", error);
        }
    };
    const update = (ru) =>{
        setEditar(true);
        setId(ru.id_ruta || ru.id);
        setDestino(ru.destino);
        setDuracion(ru.duracion_estimada || ru.duracion); 
    setDistancia(ru.distancia_km || ru.distancia); 
        setPrecio(ru.precio);
        setTipo(ru.tipo_ruta || ru.tipo);
    }

    const getRuta = async () => {
        axios.get('https://backend-terminal-pasajeros.onrender.com/rutas').then((response) => {
            setListRutas(response.data);
        });
    };

    
    useEffect(() => {
        getRuta();
    }, []); 

    const resetear = () => {
        setId('');
        setDestino('');
        setDuracion('');
        setDistancia('');
        setPrecio('');
        setTipo('');
        setEditar(false);
    }

     const confirmarRuta = (id) => {
                  toast.info(
                    <MensajeAlerta>
                      <h4>¿Confirmar registro de ruta?</h4>
                      <p>¿Desea confirmar la ruta con los datos seleccionados?</p>
                      <div className="botones-alerta">
                        <button onClick={() => {
                          toast.dismiss();
                          addRuta(); 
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
                        <h4>¿Seguro que quieres eliminar la ruta?</h4>
                        <p>¿Desea confirmar la canelacion con el datos seleccionado?</p>
                        <div className="botones-alerta">
                          <button onClick={() => {
                            toast.dismiss();
                            deleteRuta(id);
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

                const datosCompletos = destino && duracion && distancia && precio && tipo;

  return<>
  <Section>


    <div className="container">
  <div className="datos">
    
    </div>

    <div className="card text-center">
        <div classname="card-header">
            Administrar rutas
        </div>
        <div className="card-body">
        <div className="input-group mb-3">
    <span className="input-group-text" id="basic-addon1">Id</span>
    <input disabled type="number" value={id} className="form-control" placeholder="id" aria-label="Username" aria-describedby="basic-addon1" />
    </div>

    <div className="input-group mb-3">
    <span className="input-group-text" id="basic-addon1">Origen</span>
    <input disabled type="text" value={origen} className="form-control" onChange={(e)=>{setOrigen(e.target.value)}} placeholder="Punto Fijo" aria-label="Username" aria-describedby="basic-addon1" />
    </div>

    <div className="input-group mb-3">
    <span className="input-group-text" id="basic-addon1">Destino</span>
    <input type="text" value={destino} onChange={(e)=>{setDestino(e.target.value)}} className="form-control" placeholder="Ruta destino" aria-label="Username" aria-describedby="basic-addon1" />
    </div>

    <div className="input-group mb-3">
    <span className="input-group-text" id="basic-addon1">Duracion estimada:</span>
    <input type="text" value={duracion} onChange={(e)=>{setDuracion(e.target.value)}} className="form-control" placeholder="00:00:00" aria-label="Username" aria-describedby="basic-addon1" />
    </div>

    <div className="input-group mb-3 position-relative">
  <span className="input-group-text">Distancia</span>
  <input
    type="number"
    value={distancia}
    min = "0"
    onChange={(e) => setDistancia(e.target.value)}
    className="form-control ps-4"
    placeholder="0.00"
  />
  <span className="unidad-fija">km</span>
</div>

<div className="input-group mb-3 position-relative">
  <span className="input-group-text">Precio</span>
  <input
    type="number"
    min= "0"
    value={precio}
    onChange={(e) => setPrecio(e.target.value)}
    className="form-control ps-4"
    placeholder="0"
  />
   <span className="unidad-fija-start">$</span>
</div>


    <div className="input-group mb-3">
    <span className="input-group-text" id="basic-addon1">Tipo de ruta:</span>
    <select 
        value={tipo} 
        onChange={(e) => setTipo(e.target.value)} 
        className="form-control"
    >
        <option value="">Selecciona el tipo de ruta</option>
        <option value="1">Suburbana</option>
        <option value="2">Interurbana</option>
    </select>
</div>
        </div>
        <div class="card-footer text-body-secondary">
            {editar ?
            <div>
                <button disabled = {!datosCompletos} type="button" onClick={updateRuta} className="btn btn-info m-2">Modificar</button> 
                <button type="button" onClick={resetear} className="btn btn-warning m-2">cancelar</button> 
            </div>
            : <button disabled={!datosCompletos} className='btn btn-success' onClick={()=>{confirmarRuta()}}><span>Registrar</span></button>}
        </div>
        </div>


        <table class="table table-striped">

        <thead>
    <tr>
      <th scope="col">Id</th>
      <th scope="col">Origen</th>
      <th scope="col">Destino</th>
      <th scope="col">Duración</th>
      <th scope="col">Distancia</th>
      <th scope="col">Precio</th>
      <th scope="col">Tipo</th>
      <th scope="col">Acciones</th>

    </tr>
  </thead>
  <tbody>


     
  {listRutas.map((ruta, index)=>{
        return (
            <tr key={ruta.id}>
            <th scope="row">{ruta.id_ruta || ruta.id}</th>
            <td>Punto Fijo</td> 
            <td>{ruta.destino}</td>
            <td>{ruta.duracion_estimada || ruta.duracion}</td> 
            <td>{ruta.distancia_km || ruta.distancia}</td>
            <td>{ruta.precio}</td>
            <td>{ruta.tipo_ruta || ruta.tipo}</td>
            <td>
            <div class="btn-group" role="group" aria-label="Basic example">
                <button type="button" onClick={()=>{update(ruta)}} className="btn btn-info">Modificar</button>
                <button type="button"  onClick={() => confirmarEliminacion(ruta.id_ruta || ruta.id)} className="btn btn-danger">Eliminar</button>
            </div>
            </td>
          </tr>
        )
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

    .unidad-fija {
        position: absolute;
        left: 150px;
        top: 50%;
        transform: translateY(-50%);
        color: #4a5568;
        font-size: 0.9rem;
        pointer-events: none;
    }

    .unidad-fija-start {
        position: absolute;
        left: 120px;
        top: 50%;
        transform: translateY(-50%);
        color: #4a5568;
        font-size: 0.9rem;
        pointer-events: none;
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
                min-width: 100px;
            }
            
            .form-control {
                font-size: 0.85rem;
                padding: 0.3rem 0.5rem;
            }
            
            .unidad-fija,
            .unidad-fija-start {
                display: none;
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
        
        /* TABLA RESPONSIVE - Convertir en tarjetas */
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
                min-width: 120px;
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




