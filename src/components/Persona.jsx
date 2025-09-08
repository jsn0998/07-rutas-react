import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export const Persona = () => {

  // Valores por defecto de paraemtros opcionales
  const {nombre="Joseph", apellido="Sanchez"} = useParams();
  const navegar = useNavigate();

  const enviar=(e)=>{
    e.preventDefault();
    let nombre = e.target.nombre.value;
    let apellido = e.target.apellido.value;
    let url = `/persona/${nombre}/${apellido}`;
    console.log(url);
    // redirige a la ruta /persona/nombre/apellido
    if(nombre.length <= 0 && apellido.length <= 0){
      navegar("/inicio");
    }else if(nombre==="contacto"){
      navegar("/contacto");
    }else{
      navegar(url);
    }
  }

  return (
    <div>
      {!nombre && <h1>Hay ninguna persona que mostrar</h1>}
      {nombre && <h2>Pagina de persona: {nombre} {apellido}</h2>}

      <form onSubmit={enviar} >
        <input type="text" name="nombre" id="nombre" />
        <input type="text" name="apellido" id="apellido" />
        <input type="submit" name="enviar" value="enviar" />
      </form>
    </div>
  )
}
