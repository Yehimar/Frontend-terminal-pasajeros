import React from 'react'
import styled from 'styled-components'
import logo from '../assets/logo.png'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'
import { useLoader } from '../context/LoaderContext'

function Navbar() {
  const auth = useAuth();
  const navigate = useNavigate();
  const { showLoader, hideLoader } = useLoader();

  const handleLogout = () => {
    showLoader(); // ⏳ activa loader visual
  
    setTimeout(() => {
      auth.logout();       // ⛔ se hace logout después del loader
      hideLoader();        // 🔻 desactiva loader
      navigate('/login');  // 🚪 redirige suavemente
    }, 3500);
  };
  

  return <>
  <Nav>
  <div className='brand'>
    <div className="container">
        <img src={logo} alt="" />
        Alí Primera
    </div>
    <div className="toggle"></div>
  </div>

  <ul>
    <li> <a href="#home">Home</a></li>
    <li> <a href="#servicios">servicios</a></li>
    <li> <a href="#recomendaciones">Lugares</a></li>
    <li> <a href="#testimonios">Testimonios</a></li>
  </ul>

  {auth.isAuthenticated && (
        <button className='btn-shine' onClick={handleLogout}>Cerrar sesión</button>
      )}
  </Nav>
    </>
}

export default Navbar

const Nav = styled.nav`
    display: flex;
    justify-content: space-between;
    align-items: center;
    .brand {
    .container {
        display: flex;
        align-items: center;
        gap: 10px;
        font-family: 'Poppins', sans-serif;
        font-weight: 600;
        img {
            width: 50px;
            height: 50px;
            border-radius: 50%;
        
        }
            
    }
        .toogle{
                display: none;
            }
}
    
    ul{
        display: flex;
        list-style: none;
        gap: 20px;
        font-family: 'Poppins', sans-serif;
        font-weight: 500;
        
    }
        li{
        a{
        text-decoration: none;
        transition: all 0.3s ease-in-out;
        &:hover {
            color:rgb(29, 255, 104);
            transform: translateY(-3px);
        }
        }}

    
button {
  position: relative;
  margin: 10px 10px 0px 20px;
  padding: 17px 35px;
  width: 110px;
  height: 40px;
  font-size: 10px;
  letter-spacing: 1px;
  outline: none;
  text-decoration: none;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  text-transform: uppercase;
  background-color: #fff;
  border: 1px solid rgba(206, 13, 13, 0.6);
  border-radius: 10px;
  color:rgb(255, 29, 29);
  font-weight: 400;
  font-family: inherit;
  z-index: 0;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.02, 0.01, 0.47, 1);
}

button span {
  color: #164ca7;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.7px;
}

button:hover {
  animation: rotate624 0.7s ease-in-out both;
}

button:hover span {
  animation: storm1261 0.7s ease-in-out both;
  animation-delay: 0.06s;
}

@keyframes rotate624 {
  0% {
    transform: rotate(0deg) translate3d(0, 0, 0);
  }

  25% {
    transform: rotate(3deg) translate3d(0, 0, 0);
  }

  50% {
    transform: rotate(-3deg) translate3d(0, 0, 0);
  }

  75% {
    transform: rotate(1deg) translate3d(0, 0, 0);
  }

  100% {
    transform: rotate(0deg) translate3d(0, 0, 0);
  }
}

@keyframes storm1261 {
  0% {
    transform: translate3d(0, 0, 0) translateZ(0);
  }

  25% {
    transform: translate3d(4px, 0, 0) translateZ(0);
  }

  50% {
    transform: translate3d(-3px, 0, 0) translateZ(0);
  }

  75% {
    transform: translate3d(2px, 0, 0) translateZ(0);
  }

  100% {
    transform: translate3d(0, 0, 0) translateZ(0);
  }
}

.btn-shine {
  border: 1px solid;
  overflow: hidden;
  position: relative;
}

.btn-shine span {
  z-index: 20;
}

.btn-shine:after {
  background: #38ef7d;
  content: "";
  height: 155px;
  left: -75px;
  opacity: 0.4;
  position: absolute;
  top: -50px;
  transform: rotate(35deg);
  transition: all 550ms cubic-bezier(0.19, 1, 0.22, 1);
  width: 30px;
  z-index: -10;
}

.btn-shine:hover:after {
  left: 120%;
  transition: all 550ms cubic-bezier(0.19, 1, 0.22, 1);
}
`;
