
const url = 'https://pokeapi.co/api/v2/pokemon?limit=10'

type Pokemon = {
    name: string;
    url: string;
}

type PokemonList = {
    count: number,
    results: Pokemon[];
}
function printPokemonNames(pokemonList: PokemonList) {
    pokemonList.results.forEach(pokemon => {
      console.log(pokemon.name);
    });
  }

function getPokemons(url: string) {
    return fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data); 
            printPokemonNames(data);
            return data;
        });
}
