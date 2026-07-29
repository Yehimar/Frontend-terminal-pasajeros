import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [usuarios, setUsuarios] = useState([]);
  
  

  const fetchUsuarios = async () => {
    try {
        const response = await fetch("https://backend-terminal-pasajeros.onrender.com/api/transportes", {
            mode: 'cors', 
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        });
        
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        
        const data = await response.json();
        console.log('Datos recibidos:', data);
        setUsuarios(data);
    } catch (error) {
        console.error("Error al traer los usuarios:", error); 
    }
};

  useEffect(()=>{
    fetchUsuarios()
  }, [])

  return (
    <>

<div>
      <h1>Prueba de peticiones a mi base de datos</h1>
      
      <ul>
        {usuarios.map((usuario) => (
          <li>
            {usuario.nombre} {usuario.apellido} - {usuario.contraseña} - {usuario.tipo_usuario} - {usuario.permiso}
          </li>

          
        ))}
      </ul>
    </div>

    
    </>
  )
}

export default App