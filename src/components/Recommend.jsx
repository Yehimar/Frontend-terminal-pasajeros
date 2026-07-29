import React, { useEffect } from 'react'
import { useState } from 'react';
import styled from 'styled-components'
import ruta1 from '../assets/barinas.png'
import ruta3 from '../assets/taques.jpg'
import ruta4 from '../assets/valenciaP.jpg'
import ruta5 from '../assets/coro.jpg'
import ruta6 from '../assets/sanCristobal.jpg'
import ruta7 from '../assets/merida.jpeg'
import ruta8 from '../assets/amuayP.jpg'
import ruta9 from '../assets/caracas.jpg'
import ruta10 from '../assets/jada.jpeg'
import ruta11 from '../assets/puebloN.jpg'
import ruta12 from '../assets/Marazaibo.jpg'
import ruta13 from '../assets/maracay.jpg'
import ruta14 from '../assets/puertoCabello.jpg'
import axios from 'axios';

export default function Recommend({ setEditingReserva }) {
    const [listRutas, setListRutas] = useState([]);
    const [active, setActive] = useState(1);
    const handleReservar = (ruta) => {
        setEditingReserva({
            modo: 'nueva',
          id_ruta: ruta.id_ruta,
          destino: ruta.destino,
          precio: ruta.precio,
          duracion_estimada: ruta.duracion_estimada
        });
    
        const scrollTarget = document.getElementById('hero');
        if (scrollTarget) {
          scrollTarget.scrollIntoView({ behavior: 'smooth' });
        }
      };


    const detallesRutas = {
        "Coro":{
            imagen: ruta5,
            descripcion: "Coro es una ciudad venezolana ubicada en el occidente del país. Es la capital del estado Falcón y del municipio Miranda, así como el principal centro cultural, histórico, artístico, educacional y político-administrativo de toda la región falconiana. Fue fundada el 26 de julio de 1527 por Juan de Ampiés[3]​ y desde su creación fue un importante centro urbano y de operaciones durante la época colonial."
        },

        "Valencia":{
            imagen: ruta4,
            descripcion: "Valencia es una ciudad venezolana ubicada en el centro del país. Es la capital del estado Carabobo y uno de los principales centros industriales y comerciales de Venezuela. Fundada en 1555 por el conquistador español Alonso Díaz Moreno, Valencia ha sido un importante centro urbano desde la época colonial."
        },
        "Puerto Cabello":{
            imagen: ruta13,
            descripcion: "Puerto Cabello es una ciudad portuaria en el estado Carabobo, Venezuela. Es uno de los principales puertos del país y un centro comercial clave. Fundada en 1528, Puerto Cabello ha sido un importante punto de entrada y salida para mercancías y personas a lo largo de su historia."
        },
        "Caracas": {
            imagen: ruta9,
            descripcion: "Caracas es la capital de Venezuela, situada en el valle de Caracas, rodeada por montañas. Es el centro político, cultural y económico del país. Fundada en 1567 por Diego de Losada, Caracas ha sido un importante centro urbano desde la época colonial y es conocida por su rica historia y diversidad cultural."
        },
        "Merida":{
            imagen: ruta7,
            descripcion: "Mérida es una ciudad venezolana ubicada en los Andes, conocida por su belleza natural y su ambiente universitario. Es la capital del estado Mérida y alberga la Universidad de Los Andes. La ciudad es famosa por sus montañas, clima fresco y actividades al aire libre."
        },
        "San Cristobal":{
            imagen: ruta6,
            descripcion: "San Cristóbal es la capital del estado Táchira, en Venezuela. Situada en los Andes, es conocida por su clima fresco y su ambiente cultural. Fundada en 1561, San Cristóbal es un importante centro comercial y educativo en la región andina."
        },
        "Barinas":{
            imagen: ruta1,
            descripcion: "Barinas es una ciudad venezolana situada en el oeste del país, conocida por su producción agrícola y ganadera. Es la capital del estado Barinas y un importante centro comercial y cultural en la región de los Llanos."
        },
        "Puerto Cabello":{
            imagen: ruta3,
            descripcion: "Puerto Cabello es una ciudad portuaria en el estado Carabobo, Venezuela. Es uno de los principales puertos del país y un centro comercial clave. Fundada en 1528, Puerto Cabello ha sido un importante punto de entrada y salida para mercancías y personas a lo largo de su historia."
        },
        "Los taques":{
            imagen: ruta3,
            descripcion: "Los Taques es una localidad en el estado Falcón, Venezuela, conocida por su belleza natural y sus playas. Es un destino turístico popular en la región y forma parte del municipio Los Taques, que incluye varias comunidades costeras."
        },
        "Maracay":{
            imagen: ruta13,
            descripcion: "Maracay es una ciudad en el estado Aragua, Venezuela. Es una de las ciudades más grandes del país y un importante centro económico y cultural. La ciudad es conocida por su entorno natural, su industria petrolera y su rica historia."
        },
        "Maracaibo":{
            imagen: ruta12,
            descripcion: "Maracaibo es una ciudad en el estado Zulia, Venezuela. Es una de las ciudades más grandes del país y un importante centro económico y cultural. La ciudad es conocida por su entorno natural, su industria petrolera y su rica historia."
        }
    }

    const getRuta = async () => {
        axios.get('https://backend-terminal-pasajeros.onrender.com/rutas').then((response) => {
            setListRutas(response.data);
        });
    };

    useEffect(()=>{
        getRuta()
      }, [])

const tipoRuta = [
    "Rutas suburbanas",
    "Rutas interurbanas",
]

const rutasFiltradas = listRutas.filter(
  (ruta) => Number(ruta.tipo_ruta) === Number(active)
);


return <>
<Section id="recomendaciones">
    <h2 className='tittle'>Rutas a las que podrías viajar</h2>
    <div className="rutas">
        <ul>
            {tipoRuta.map((ruta, index) => {
                return <li key={index} className={active === index + 1 ? 'active' : ''} onClick={() => setActive(index + 1)}>{ruta}</li>
            })}
        </ul>
    </div>

<div className="lugares">
  {rutasFiltradas.map((lugar, index) => {
    const destinoLimpio = lugar.destino?.trim();
    
    const ruta = detallesRutas[destinoLimpio] || {};
    
    const imagenFinal = ruta.imagen || ruta5; 

    return (
      <div className="lugar" key={index}>
        <div className="image">
          <img 
            src={imagenFinal} 
            alt={lugar.destino || 'Destino'} 
            onError={(e) => { e.target.src = ruta5; }}
          />
        </div>
        <div className="content">
          <h3>{lugar.destino}</h3>
          <p>{ruta.descripcion || "Descripción no disponible para este destino."}</p>
          <div className="details">
            <span className="price">{lugar.precio}$</span>
            <span className="duration">{lugar.duracion_estimada}</span>
          </div>
          <button onClick={() => handleReservar(lugar)} className="reservar-btn">
            Reservar ahora
          </button>
        </div>
      </div>
    );
  })}
</div>
</Section>
</>
}

const Section = styled.section`
padding: 5rem 2rem;
max-width: 1200px;
margin: 0 auto;

.tittle{
text-align: center;
font-size: 2.5rem;
color: #2a2a2a;
margin-bottom: 2rem;
font-weight: 600;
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
        background: #8338ec;
        color: white;
        box-shadow: 0 2px 5px rgba(0,0,0,0.2);
    }
}
}

.lugares{
display: grid;
grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
gap: 2rem;
padding: 0 1rem;

.lugar{
    background: white;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    transition: all 0.3s ease;
    display: flex;
    flex-direction: column;
    
    &:hover{
        transform: translateY(-5px);
        box-shadow: 0 15px 30px rgba(0,0,0,0.15);
    }

    .image {
        height: 200px;
        overflow: hidden;
        
        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.5s ease;
        }
    }

    &:hover .image img {
        transform: scale(1.05);
    }

    .content {
        padding: 1.5rem;
        display: flex;
        flex-direction: column;
        flex-grow: 1;

        h3 {
            font-size: 1.4rem;
            color: #333;
            margin-bottom: 0.8rem;
            font-weight: 600;
        }

        p {
            color: #666;
            line-height: 1.5;
            margin-bottom: 1.5rem;
            flex-grow: 1;
        }

        .details {
            display: flex;
            justify-content: space-between;
            margin-bottom: 1.5rem;
            font-weight: 500;

            .price {
                color: #8338ec;
                font-size: 1.2rem;
                font-weight: 600;
            }

            .duration {
                color: #666;
                display: flex;
                align-items: center;
                
                &::before {
                    content: "⏱️";
                    margin-right: 5px;
                }
            }
        }

        .reservar-btn {
            background: #8338ec;
            color: white;
            border: none;
            padding: 0.8rem;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            font-size: 1rem;
            width: 100%;

            &:hover {
                background: #6a2fc0;
                transform: translateY(-2px);
            }

            &:active {
                transform: translateY(0);
            }
        }
    }
}
}

@media (max-width: 768px) {
.lugares {
    grid-template-columns: 1fr;
    padding: 0;
}

.rutas ul {
    flex-direction: column;
    border-radius: 12px;
    padding: 0;
    
    li {
        border-radius: 0;
        text-align: center;
    }
}
}
`;