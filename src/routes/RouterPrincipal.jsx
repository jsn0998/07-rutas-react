import React from 'react';
import {BrowserRouter, Routes, Route,  NavLink, Link, Navigate} from 'react-router-dom';

import { Inicio } from '../components/Inicio';
import { Contacto } from '../components/Contacto';
import { Error } from '../components/Error';
import { Articulos } from '../components/Articulos';
import { Persona } from '../components/Persona';
import { PanelControl } from '../components/PanelControl';

// Subrutas
import { InicioPanel } from '../components/panel/Inicio';
import { CrearPanel } from '../components/panel/Crear';
import { GestionPanel } from '../components/panel/Gestion';
import { AcercaPanel } from '../components/panel/Acerca';

export const RouterPrincipal = () => {
  return (
    <BrowserRouter>

        <header>
            Este es el header de pagina
        </header>
        <hr />

        <nav>
            <ul>
                <li>
                    <NavLink  to="/inicio" className={({isActive})=>isActive?"activado":""} >
                        Inicio
                    </NavLink>
                </li>
                <li>
                    <NavLink  to="/articulos" className={({isActive})=>isActive?"activado":""} >
                        Articulos
                    </NavLink>
                </li>
                <li>
                    <NavLink  to="/contacto" className={({isActive})=>isActive?"activado":""} >
                        Contacto
                    </NavLink>
                </li>
                <li>
                    <NavLink  to="/panel" className={({isActive})=>isActive?"activado":""} >
                        Panel
                    </NavLink>
                </li>
            </ul>
        </nav>

        <section className='contenido-principal'>
            {/* Cargar componentes*/}
            {/* Aqui se carga el componente que coincide con el path */}
            <Routes>
                <Route  path='/'  element={<Inicio />}  />
                <Route  path='/inicio'  element={<Inicio />}  />
                <Route  path='/articulos'  element={<Articulos />}  />
                <Route  path='/contacto'  element={<Contacto />}  />
                <Route  path='/persona/:nombre/:apellido'  element={<Persona />}  />
                <Route  path='/persona/:nombre'  element={<Persona />}  />
                <Route  path='/persona'  element={<Persona />}  />
                <Route  path='/redirigir'  element={<Navigate to="/persona/victor/robles"  />}  />

                <Route  path='/panel/*'  element={<PanelControl />}  >
                    <Route  index element={ <InicioPanel />}  />
                    <Route  path='inicio' element={ <InicioPanel />}  />
                    <Route  path='crear-articulos' element={ <CrearPanel />}  />
                    <Route  path='gestion-usuarios' element={ <GestionPanel />}  />
                    <Route  path='acerca-de' element={ <AcercaPanel />}  />
                </Route>

                <Route  path='*'  element={<Error />}  />
            </Routes>
        </section>

        <hr />
        <footer>
            Este es el pie de pagina
        </footer>
    </BrowserRouter>
  )
}
