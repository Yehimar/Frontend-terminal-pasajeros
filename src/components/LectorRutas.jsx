import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import Swal from 'sweetalert2';
import Navbar from './Navbar';



export default function Rutas() {

  

    const [active, setActive] = useState(1);
    const [listRutas, setListRutas] = useState([]);
    const [editar, setEditar] = useState(false);

    const getRuta = async () => {
        axios.get('https://backend-terminal-pasajeros.onrender.com/rutas').then((response) => {
            setListRutas(response.data);
        });
    };

    
    useEffect(() => {
        getRuta();
    }, []); 


  return<>
  <Section>


    <div className="container">
  <div className="datos">
    
    </div>

    <div className="card text-center">
        <div classname="card-header">
            Vista rutas
        </div>
      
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
      <th scope="col">Estado</th>
    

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
            <td>{ruta.estado_ruta || ruta.estado}</td>
            <td>
            </td>
          </tr>
        )
  })}

  </tbody>
        </table>
        
            

          
            
  </Section>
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

    .rutas{
display: flex;
justify-content: center;
margin: 2rem 0 3rem;

ul{
    display: flex;
    list-style: none;
    gap: 1rem;
    background: #f5f5f5;
    padding: 0.5rem;
    border-radius: 50px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);

    li{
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

    .active{
        background:rgb(60, 31, 224);
        color: white;
        box-shadow: 0 2px 5px rgba(0,0,0,0.2);
    }
}
}
`;


