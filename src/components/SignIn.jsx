import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useAuth } from '../auth/AuthProvider';
import { Navigate, useNavigate } from 'react-router-dom';
import { API_URL } from '../auth/constans';
import AsideLogin from './AsideLogin';
import { useLoader } from '../context/LoaderContext';
import api from './api';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';



const SignIn = () => {
  const { showLoader, hideLoader } = useLoader();

  const [usuario, setUsuario] = useState("")
  const [contraseña, setCotraseña] = useState("")
  const auth = useAuth();
  const [errorResponse, setErrorResponse] = useState("")

  const [mensaje, setMensaje] = useState(""); 
  const goTo = useNavigate();

  useEffect(() => {
    hideLoader();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    showLoader(); 
    
    try {
      const response = await api.post('api/login', { 
          usuario, 
          contraseña 
      });
      
      if (response.data) {
          toast.success("Inicio de sesión exitoso!");
          setMensaje("✅ Inicio de sesión exitoso");
          setErrorResponse(""); 
          
          auth.login(response.data.body.user, {
              accessToken: response.data.body.accessToken,
              refreshToken: response.data.body.refreshToken
          });

          setTimeout(() => {
            switch (response.data.body.user.tipo_id) {
              case 1:
                window.location.href = "/operativo";
                break;
              case 2:
                window.location.href = "/pasajero";
                break;
              case 5:
                window.location.href = "/linea";
                break;
              case 3:
                window.location.href = "/lector";
                break;
              default:
                window.location.href = "/";
            }
          }, 4000); 
          } else {
           
            const mensaje = json.body?.error || "Credenciales incorrectas";
            setErrorResponse(mensaje);
            toast.error(mensaje);
            hideLoader(); 
          }
          
        } catch (error) {
          const mensaje = error.response?.data?.body?.error || "Credenciales incorrectas";
          setErrorResponse(mensaje);
          toast.error(mensaje);
          hideLoader(); 
        }
      }

  return (
    <>
      <AsideLogin/>
      <StyledWrapper>
        <form className="form" onSubmit={handleSubmit}>
          <p className="form-title">Inicio sesion</p>
          {mensaje && <p className="alert">{mensaje}</p>} 
          {!!errorResponse && <p className='alert'>{errorResponse}</p>}
          <div className="input-container">
            <input type="username" placeholder="Usuario"  value={usuario} onChange={(e)=>setUsuario(e.target.value)}/>
            <span>
            </span>
          </div>
          <div className="input-container">
            <input type="password" placeholder="Contraseña" value={contraseña} onChange={(e)=>setCotraseña(e.target.value)}/>
          </div>
          <button type="submit" className="submit">
            Sign in
          </button>
          <p className="signup-link">
            No account?
            <a href="/signup" onClick={(e) => { e.preventDefault(); goTo("/signup"); }}>Sign up</a>
          </p>
        </form>
      </StyledWrapper>
      <ToastContainer position="top-center" autoClose={5000} />
    </>
  );
}

const StyledWrapper = styled.div`
  display: flex; 
  justify-content: center;
  align-items: center;
  height: 100vh; 
  width: 100vw; 

  .form {
    background-color: #fff;
    display: block;
    padding: 1rem;
    max-width: 350px;
    border-radius: 0.5rem;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)
  }

  .form-title {
    font-size: 1.25rem;
    line-height: 1.75rem;
    font-weight: 600;
    text-align: center;
    color: #000;
  }

  .input-container {
    position: relative;
  }

  .input-container input, .form button {
    outline: none;
    border: 1px solid #e5e7eb;
    margin: 8px 0;
  }

  .input-container input {
    background-color: #fff;
    padding: 1rem;
    padding-right: 3rem;
    font-size: 0.875rem;
    line-height: 1.25rem;
    width: 300px;
    border-radius: 0.5rem;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  }

  .submit {
    display: block;
    padding-top: 0.75rem;
    padding-bottom: 0.75rem;
    padding-left: 1.25rem;
    padding-right: 1.25rem;
    background-color: #4F46E5;
    color: #ffffff;
    font-size: 0.875rem;
    line-height: 1.25rem;
    font-weight: 500;
    width: 100%;
    border-radius: 0.5rem;
    text-transform: uppercase;
  }

  .signup-link {
    color: #6B7280;
    font-size: 0.875rem;
    line-height: 1.25rem;
    text-align: center;
  }

  .signup-link a {
    text-decoration: underline;
  }`;

export default SignIn;
