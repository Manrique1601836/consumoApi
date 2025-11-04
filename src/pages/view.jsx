import { useEffect, useState } from "react";
import Api from "../api/api";


export default function View() {
  const [pokemon , setPoke] = useState([]);
  const [loading , setLoading] = useState(true);

  useEffect(() => {
    Api().then(data => {
        setPoke(data)
        setLoading(false)
    });
  }, []);


  return (
    <div>
      <h1>PokéAPI</h1>
        {loading ? (
        <p>Cargando datos</p>
      ) : pokemon && pokemon.length > 0 ? (
        <ul>
            {pokemon.map((pokemon, index) => (
                <li key={index}>{pokemon.name}</li>
            ))}
        </ul>
      ): (
        <p> no hay nada de nada</p>
      )}
    </div>
  );
}


