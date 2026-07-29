import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



export default function Horarios() {

    const [listTransporte, setListTransporte] = useState([]);

    const getTransporte = async () => {
        axios.get('https://backend-terminal-pasajeros.onrender.com/transporte').then((response) => {
            setListTransporte(response.data);
        });
    };

    useEffect(() => {
        getTransporte();
    }, []); 


  return<>
  <Section>
    <div className="container">
  <div className="datos">
    
    </div>

    <div className="card text-center">
        <div classname="card-header">
            Vista transportes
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


