import { useEffect, useState } from "react";
import Api from "../api/api";
import Buscador from "../api/contador";
import Chari from "../api/sub";


export default function View() {

  const [count , setCount] = useState([]);
  const [pika , setPika] = useState([]);
  const [chari , setChari] = useState([]);

  const [pokemon , setPoke] = useState([]);
  const [loading , setLoading] = useState(true);

  useEffect(() => {
    Api()
    .then(data => {
        setPoke(data);
        setCount(data.length);
        setLoading(false);
    })
    .catch(error => {
      console.error("Hubo un error ", error);
      setPoke([{ name: "Pikachu" }]);
      setCount(1)
      setLoading(false);
    })
    Buscador()
    .then(resultado => setPika(resultado))
    .catch(error => console.error("Error ",error));

    Chari()
    .then(resultado => setChari(resultado))
    .catch(error => console.error("Error ",error));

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

      <h1>{count}</h1>
      <h1>{pika}</h1>
      <h1>{chari}</h1>
    </div>
  );
}


