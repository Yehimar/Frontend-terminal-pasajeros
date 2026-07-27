import React from 'react';
import styled from 'styled-components';
import { useLoader } from '../context/LoaderContext';

const Loader = () => {
    const { isLoading } = useLoader();
  
    if (!isLoading) return null;
  
    return (
      <StyledOverlay>
        <StyledWrapper>
          <div className="honeycomb">
            <div />
            <div />
            <div />
            <div />
            <div />
            <div />
            <div />
          </div>
        </StyledWrapper>
      </StyledOverlay>
    );
  }
  const StyledOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(12, 12, 12, 0.8);
  backdrop-filter: blur(3px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const StyledWrapper = styled.div`
  @-webkit-keyframes honeycomb {
    0%,
    20%,
    80%,
    100% {
      opacity: 0;
      -webkit-transform: scale(0);
      transform: scale(0);
    }

    30%,
    70% {
      opacity: 1;
      -webkit-transform: scale(1);
      transform: scale(1);
    }
  }

  @keyframes honeycomb {
    0%,
    20%,
    80%,
    100% {
      opacity: 0;
      -webkit-transform: scale(0);
      transform: scale(0);
    }

    30%,
    70% {
      opacity: 1;
      -webkit-transform: scale(1);
      transform: scale(1);
    }
  }

  .honeycomb {
    height: 48px; /* Aumenta el tamaño */
    position: relative;
    width: 80px; /* Aumenta el tamaño */
  }

  .honeycomb div {
    -webkit-animation: honeycomb 2.1s infinite backwards;
    animation: honeycomb 2.1s infinite backwards;
    background: #0d2499; /* Cambia el color a azul */
    height: 24px; /* Aumenta el tamaño */
    margin-top: 12px; /* Ajusta el margen */
    position: absolute;
    width: 48px; /* Aumenta el tamaño */
  }

  .honeycomb div:after, .honeycomb div:before {
    content: '';
    border-left: 24px solid transparent; /* Ajusta el tamaño */
    border-right: 24px solid transparent; /* Ajusta el tamaño */
    position: absolute;
    left: 0;
    right: 0;
  }

  .honeycomb div:after {
    top: -12px; /* Ajusta el margen */
    border-bottom: 12px solid #0d2499; /* Cambia el color a azul */
  }

  .honeycomb div:before {
    bottom: -12px; /* Ajusta el margen */
    border-top: 12px solid #0d2499; /* Cambia el color a azul */
  }

  .honeycomb div:nth-child(1) {
    -webkit-animation-delay: 0s;
    animation-delay: 0s;
    left: -56px; /* Ajusta la posición */
    top: 0;
  }

  .honeycomb div:nth-child(2) {
    -webkit-animation-delay: 0.1s;
    animation-delay: 0.1s;
    left: -28px; /* Ajusta la posición */
    top: 44px; /* Ajusta la posición */
  }

  .honeycomb div:nth-child(3) {
    -webkit-animation-delay: 0.2s;
    animation-delay: 0.2s;
    left: 28px; /* Ajusta la posición */
    top: 44px; /* Ajusta la posición */
  }

  .honeycomb div:nth-child(4) {
    -webkit-animation-delay: 0.3s;
    animation-delay: 0.3s;
    left: 56px; /* Ajusta la posición */
    top: 0;
  }

  .honeycomb div:nth-child(5) {
    -webkit-animation-delay: 0.4s;
    animation-delay: 0.4s;
    left: 28px; /* Ajusta la posición */
    top: -44px; /* Ajusta la posición */
  }

  .honeycomb div:nth-child(6) {
    -webkit-animation-delay: 0.5s;
    animation-delay: 0.5s;
    left: -28px; /* Ajusta la posición */
    top: -44px; /* Ajusta la posición */
  }

  .honeycomb div:nth-child(7) {
    -webkit-animation-delay: 0.6s;
    animation-delay: 0.6s;
    left: 0;
    top: 0;
  }
`;


export default Loader;
