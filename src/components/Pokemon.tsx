import PokemonList from "./PokemonList"

export default async function Pokemon() {
  const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100')
  const { results } = await res.json()

  return <PokemonList pokemons = {results} />
}