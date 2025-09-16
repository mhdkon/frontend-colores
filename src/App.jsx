import { useState, useEffect } from 'react';
import ContextoError from './Contexto';
import Formulario from "./Formulario";
import Item from "./Item";

function App() {

  const [colores, setColores] = useState([]);
  const [error, setError] = useState(false);
  const [msgError, setMsgError] = useState("");

  useEffect(() => {
    // Carga inicial de los datos
    fetch("https://todo-colores-6.onrender.com/colores")
      .then(respuesta => respuesta.json())
      .then(colores => {
        setColores(colores.map(color => {
          const { r, g, b } = color;
          return { id: color._id, r, g, b };
        }));
      })
      .catch(() => {
        setMsgError("error cargando los colores")
        setError(true)
      });
  }, []);

  function crearColor(color) {
    setColores([...colores, color]);
  }

  function borrarColor(id) {
    setColores(colores.filter(color => color.id !== id));
  }

  return (
    <ContextoError.Provider value={{ error, setError, msgError, setMsgError }}>
      <Formulario crearColor={crearColor} />
      <ul>
        {colores.map(({ id, r, g, b }) => (
          <Item key={id} id={id} r={r} g={g} b={b} borrarColor={borrarColor} />
        ))}
      </ul>
    </ContextoError.Provider>
  );
}

export default App;
