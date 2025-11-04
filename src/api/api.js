

const url = "https://pokeapi.co/api/v2/pokemon?limit=5000";

async function Api(){
    try{
        const respons = await fetch(url);

        if(!respons.ok){
            throw new Error("Salio algo mal");
        }

        const data = await respons.json()
        return data.results || [];

    } catch (error){
        console.log("Error ", error);
        throw Error;
    }
}

export default Api;