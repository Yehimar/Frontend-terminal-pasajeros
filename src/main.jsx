import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './routes/Login.jsx'
import SignUp from './routes/SignUp.jsx'
import Admin from './routes/Admin.jsx'
import RouteProtected from './routes/RouteProtected.jsx'
import { AuthProvider } from './auth/AuthProvider.jsx'
import { Operativo } from './routes/Operativo.jsx'
import { Lineas } from './routes/Lineas.jsx'
import Pasajeros from './routes/Pasajeros.jsx'
import ReservasLineas from './components/ReservasLineas.jsx'
import Lector from './routes/Lector.jsx'
import Principal from './routes/Principal.jsx'
import { LoaderProvider } from './context/LoaderContext.jsx'
import Loader from './components/Loader.jsx'


const router = createBrowserRouter([
  {
    path: "/",
    element: <Principal />, 
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
    path: '/operativo',
    element: (
      <RouteProtected>
        <Operativo />
      </RouteProtected>
    ),
  },

  {
    path: '/linea',
    element: (
      <RouteProtected>
        <Lineas />
      </RouteProtected>
    ),
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/pasajero",
    element: (
      <RouteProtected>
        <Pasajeros />
      </RouteProtected>
    ),
  },
    {
      path: "/principal",
      element: <Principal />
    },
    {
      path: "/lector",
      element: (
        <RouteProtected>
          <Lector />
        </RouteProtected>
      )
    },
  {
    path: "/admin",
    element: (
      <RouteProtected>
        <Admin />
      </RouteProtected>
    ),
  },
]);

const Root = () => (
  <AuthProvider>
  <LoaderProvider>
    <Loader /> 
    <RouterProvider router={router} />
  </LoaderProvider>
</AuthProvider>
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>
)
