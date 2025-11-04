

const url = "https://pokeapi.co/api/v2/pokemon?limit=10";

async function Api(){
    try{
        const respons = await fetch(url)
        const data = await respons.json()
        return data.results || [];
    } catch {
        console.log("Error")
        return[];
    }
}

export default Api;