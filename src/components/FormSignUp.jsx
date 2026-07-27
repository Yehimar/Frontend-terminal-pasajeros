import React, { useState } from 'react';
import styled from 'styled-components';
import { useAuth } from '../auth/AuthProvider';
import { Navigate, useNavigate } from 'react-router-dom';
import { API_URL } from '../auth/constans';
import AsideLogin from './AsideLogin';
import { useLoader } from '../context/LoaderContext';

const FormSignUp = () => {
  const {showLoader, hideLoader} = useLoader();

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [username, setUsername] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [confirmarContrasena, setConfirmarContrasena] = useState("");
    const auth = useAuth();

    const [mensaje, setMensaje] = useState(""); 
    const [errorResponse, setErrorResponse] = useState("");
    const goTo = useNavigate();

async function handleSubmit(e) {
  e.preventDefault();
  showLoader();
  console.log("Datos enviados al backend:", { nombre, email, telefono, username, contraseña }); 
  try {
    const response = await fetch(`${API_URL}signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre, 
        email, 
        telefono, 
        username, 
        contraseña
      }),
    });

    if (response.ok) {
      setMensaje("✅ Usuario creado exitosamente"); 
      setErrorResponse("");
      setTimeout(()=>{
        hideLoader();
        goTo("/login")
      }, 3000)
      console.log("Usuario creado")
    } else {
     console.log("error al cargar usuarios")
      const json = await response.json();
      setErrorResponse(json.body.error)
      setMensaje("")
      return;
    }
  } catch (error) {
    setMensaje("Error en la petición");
  }
}

return (

  <>
  <AsideLogin/>
    <StyledWrapper>
    <div className="form-box">
      <form className="form" onSubmit={handleSubmit}>
        <span className="title">Sign up</span>
        <span className="subtitle">Registrate aqui.</span>
        {mensaje && <p className="alert">{mensaje}</p>} 
        {!!errorResponse && <p className='alert'>{errorResponse}</p>}
        <div className="form-container">
        <input type="text" className="input" placeholder="Nombre completo" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            <input type="email" className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="tel" className="input" placeholder="Teléfono" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
            <input type="text" className="input" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
            <input type="password" className="input" placeholder="Contraseña" value={contraseña} onChange={(e) => setContraseña(e.target.value)} />
            <input type="password" className='input' placeholder='Confirmar contraseña' value={confirmarContrasena} onChange={((e)=>setConfirmarContrasena(e.target.value))} />
            {confirmarContrasena.length > 0 && contraseña !== confirmarContrasena && (
              <p className="confirmacion">Las contraseñas no coinciden</p>
)}
        </div>
        <button disabled={!nombre || !email || !telefono || !username || !contraseña || !confirmarContrasena ||
                contraseña !== confirmarContrasena}>
                Sign up
        </button>

      </form>
    </div>
  </StyledWrapper>
  </>
  
)};


const StyledWrapper = styled.div`
  display: flex; 
  justify-content: center;
  align-items: center;
  height: 100vh; 
  width: 100vw;

  .form-box {
    max-width: 300px;
    background: #f1f7fe;
    overflow: hidden;
    border-radius: 16px;
    color: #010101;
  }

  .form {
    position: relative;
    display: flex;
    flex-direction: column;
    padding: 32px 24px 24px;
    gap: 16px;
    text-align: center;
  }

  /*Form text*/
  .title {
    font-weight: bold;
    font-size: 1.6rem;
  }

  .subtitle {
    font-size: 1rem;
    color: #666;
  }

  /*Inputs box*/
  .form-container {
    overflow: hidden;
    border-radius: 8px;
    background-color: #fff;
    margin: 1rem 0 .5rem;
    width: 100%;
  }

  .input {
    background: none;
    border: 0;
    outline: 0;
    height: 40px;
    width: 100%;
    border-bottom: 1px solid #eee;
    font-size: .9rem;
    padding: 8px 15px;
  }

  .form-section {
    padding: 16px;
    font-size: .85rem;
    background-color: #e0ecfb;
    box-shadow: rgb(0 0 0 / 8%) 0 -1px;
  }

  .form-section a {
    font-weight: bold;
    color: #0066ff;
    transition: color .3s ease;
  }

  .form-section a:hover {
    color: #005ce6;
    text-decoration: underline;
  }

  /*Button*/
  .form button {
    background-color: #0066ff;
    color: #fff;
    border: 0;
    border-radius: 24px;
    padding: 10px 16px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color .3s ease;
  }

  .form button:hover {
    background-color: #005ce6;
  }
    .form button:disabled {
  background-color: #ccc;
  color: #666;
  cursor: not-allowed;
  opacity: 0.7;
}
  .confirmacion {
  color: red;
  font-size: 0.85rem;
  margin-top: 0.25rem;
  text-align: left;
}

`;

  

export default FormSignUp;
