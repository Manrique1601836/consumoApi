
const url = "https://pokeapi.co/api/v2/pokemon?limit=5000";

async function Buscador(){
    try{
        const ress = await fetch(url);
        const data = await ress.json();
        const buscador = data.results;

        const encontrado = buscador.some(a => a.name === "pikachu");

        if (encontrado) {
            console.log("Encontrado");
            return "Pikachu pika pika";
        } else {
            console.log("no encontrado");
            return "No encontrado";
        }

    } catch (error){
        console.error(error);
        return "Error al buscar";
    }
}

export default Buscador;