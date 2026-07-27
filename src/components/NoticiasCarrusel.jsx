import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import noticia1 from './../assets/noticia1.jpg'; 
import noticia2 from './../assets/noticia2.jpg';
import noticia3 from './../assets/noticia3.jpg';


const NoticiasCarrusel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const noticias = [
    {
      id: 1,
      titulo: "Avanza la recuperación del Terminal de pasajeros Alí Primera",
      contenido: "La primera etapa de mantenimiento y recuperación del Terminal de Pasajeros Alí Primera avanza con firmeza, alineada con la cuarta línea de transformación del presidente Nicolás Maduro, que busca fortalecer el bienestar social y mejorar la calidad de vida de la población.",
      fecha: "15 Jun 2025",
      imagen: noticia1
    },
    {
      id: 2,
      titulo: "Seguimos transformando nuestros espacios",
      contenido: "Siguiendo las instrucciones del alcalde Luis Piña y enmarcadas en la línea de trabajo emanada por el gobernador Víctor Clark, y el presidente Nicolás Maduro, seguimos avanzando en la modernización del Terminal de Pasajeros Alí Primera.",
      fecha: "10 Jun 2023",
      imagen: noticia2
    },
    {
      id: 3,
      titulo: "Terminal de pasajeros Alí Primera establece conexión con Digitel",
      contenido: "En el Terminal de Pasajeros Alí Primera seguimos avanzando hacia la transformación digital y el fortalecimiento institucional. El presidente Jairo Morles sostuvo una importante reunión con Mariana Tablante, gerente general de Digitel en Falcón, para coordinar nuevas actualizaciones tecnológicas que beneficiarán a las empresas que hacen vida en nuestras instalaciones",
      fecha: "5 Jun 2025",
      imagen: noticia3
    },
    {
      id: 4,
      titulo: "Promociones de verano",
      contenido: "Descuentos especiales en rutas seleccionadas.",
      fecha: "1 Jun 2023",
      imagen: noticia1
    }
  ];

  const nextNoticia = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === noticias.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevNoticia = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? noticias.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    const intervalo = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === noticias.length - 1 ? 0 : prevIndex + 1
      );
    }, 10000); 
  
    return () => clearInterval(intervalo); 
  }, [noticias.length]);
  

  return (
    <NoticiasContainer>
      <TituloSeccion>
        <h2>Noticias y Avisos</h2>
        <ControlesCarrusel>
          <button onClick={prevNoticia}><FaChevronLeft /></button>
          <button onClick={nextNoticia}><FaChevronRight /></button>
        </ControlesCarrusel>
      </TituloSeccion>
      
      <CarruselContainer>
        {noticias.map((noticia, index) => (
          <NoticiaCard 
            key={noticia.id}
            active={index === currentIndex}
          >
            <ImagenNoticia>
              <img src={noticia.imagen} alt={noticia.titulo} />
            </ImagenNoticia>
            <ContenidoNoticia>
              <h3>{noticia.titulo}</h3>
              <p>{noticia.contenido}</p>
              <span>{noticia.fecha}</span>
            </ContenidoNoticia>
          </NoticiaCard>
        ))}
      </CarruselContainer>
      
      <Indicadores>
        {noticias.map((_, index) => (
          <Indicador 
            key={index}
            active={index === currentIndex}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </Indicadores>
    </NoticiasContainer>
  );
};

const NoticiasContainer = styled.section`
  padding: 2rem;
  background: #f0f9ff;
  margin: 1rem 0;
`;

const TituloSeccion = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  
  h2 {
    color: #1e40af;
    font-size: 1.5rem;
  }
`;

const ControlesCarrusel = styled.div`
  display: flex;
  gap: 0.5rem;
  
  button {
    background: #e0f2fe;
    border: none;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #0369a1;
    transition: all 0.2s ease;
    
    &:hover {
      background: #bae6fd;
    }
    
    svg {
      font-size: 1rem;
    }
  }
`;

const CarruselContainer = styled.div`
  display: flex;
  overflow: hidden;
  position: relative;
  height: 300px; /* Aumentamos la altura para las imágenes */
  border-radius: 10px;
`;

const NoticiaCard = styled.div`
  min-width: 100%;
  display: flex;
  position: absolute;
  top: 0;
  left: 0;
  opacity: ${props => props.active ? 1 : 0};
  transition: opacity 0.5s ease;
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  overflow: hidden;
`;

const ImagenNoticia = styled.div`
  width: 40%;
  height: 300px;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
    
    ${NoticiaCard}:hover & {
      transform: scale(1.03);
    }
  }
`;

const ContenidoNoticia = styled.div`
  width: 60%;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  
  h3 {
    color: #1e40af;
    margin-bottom: 0.8rem;
    font-size: 1.3rem;
  }
  
  p {
    color: #4b5563;
    margin-bottom: 1rem;
    line-height: 1.5;
  }
  
  span {
    color: #64748b;
    font-size: 0.9rem;
  }
`;

const Indicadores = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1rem;
`;

const Indicador = styled.div`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${props => props.active ? '#3b82f6' : '#cbd5e1'};
  cursor: pointer;
  transition: all 0.2s ease;
`;

export default NoticiasCarrusel;