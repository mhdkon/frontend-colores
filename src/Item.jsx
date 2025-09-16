import { useState, useContext } from "react";
import contextoError from "./Contexto";

function Item({ id, r, g, b, borrarColor }) {
  const [borrando, setBorrando] = useState(false);

  // Obtenemos el contexto para manejar errores
  const { setError, setMsgError } = useContext(contextoError);

  const handleClick = async () => {
    setBorrando(true);
    try {
      const response = await fetch(`https://todo-colores-6.onrender.com/colores/borrar/${id}`, {
        method: "DELETE",
      });

      if (response.status === 204) {
        
        borrarColor(id);
      } else {
        
        const data = await response.json();
        setMsgError(data.error || "Error desconocido al borrar");
        setError(true);
        setBorrando(false);
      }
    } catch (error) {
      
      setMsgError("Error al borrar el color");
      setError(true);
      setBorrando(false);
    }
  };

  return (
    <li
      onClick={handleClick}
      style={{ backgroundColor: `rgb(${[r, g, b].join(",")})` }}
    >
      {borrando ? "...borrando" : [r, g, b].join(",")}
    </li>
  );
}

export default Item;
