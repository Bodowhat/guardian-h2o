import { useState } from 'react';
import './App.css';

function App() {
  const [mensaje, setMensaje] = useState("¿Quieres un consejo para cuidar el agua?");

  const pedirConsejo = async () => {
    try {
      const respuesta = await fetch('http://localhost:3000/api/consejos');
      const datos = await respuesta.json();
      const azar = datos[Math.floor(Math.random() * datos.length)];
      setMensaje(azar.texto);
    } catch (error) {
      setMensaje("Error: El servidor backend no está encendido todavía.");
    }
  };

  return (
    <div className="pantalla">
      <div className="tarjeta">
        <h1>💧 Guardián H2O</h1>
        <p className="texto-consejo">{mensaje}</p>
        <button onClick={pedirConsejo} className="boton">
          Obtener nuevo consejo
        </button>
      </div>
    </div>
  );
}

export default App;