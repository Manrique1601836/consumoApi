import { useEffect } from "react";

const url = "https://pokeapi.co/api/v2/pokemon?limit=5000";

async function Chari(){
    try{
        const respon = await fetch(url);
        const datos = await respon.json();
        const encontrado = datos.results;

        const pokemonencontrado = encontrado.some(z => z.name === "charizard");

        if (pokemonencontrado){
            console.log("se pudo encontrar");
            return "charizard contrado";
        } else {
            console.log("no se a encontrado a charizard");
            return "No se pudo";
        }

    } catch (error) {
        console.log(error);
        return "Error encontrado";
    }
    
}

export default Chari;