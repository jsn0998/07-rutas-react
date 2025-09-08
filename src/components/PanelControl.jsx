import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

export const PanelControl = () => {
  return (
    <div>
        <h1>Panel de Control</h1>
        <p>Elige una de las siguientes opciones</p>

        <nav>
            <ul>
                <li>
                  <NavLink to="/panel/inicio">Inicio Panel</NavLink>
                </li>
                <li>
                  <NavLink to="/panel/crear-articulos">Crear Panel</NavLink>
                </li>
                <li>
                  <NavLink to="/panel/gestion-usuarios">Gestion Panel</NavLink>
                </li>
                <li>
                  <NavLink to="/panel/acerca-de">Acerca Panel</NavLink>
                </li>
            </ul>
        </nav>

        <div>
          {/* Cargar aqui los componentes de la subruta */}
          <Outlet />
        </div>
    </div>
  )
}
