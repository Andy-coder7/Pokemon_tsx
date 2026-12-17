import Link from 'next/link'
import { notFound } from 'next/navigation'

interface PokemonDetail {
  id: number
  name: string
  height: number
  weight: number
}

export default async function PokemonPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params

  const apiUrl = `https://pokeapi.co/api/v2/pokemon/${name}`
  const res = await fetch(apiUrl)
  if (!res.ok) notFound()
  const pokemon: PokemonDetail = await res.json()

  return (
    <main>
      <Link href="/" className='pokemon-search'>← Retour à la liste</Link>
      <div className='pokemon-card'>
      <h1>
       <p className='pokemon-name'>id : {pokemon.id} </p>
        <p className='pokemon-name'>nom : {pokemon.name} </p>
      </h1>

      <p className='pokemon-name'>Taille : {pokemon.height / 10} m</p>
      <p className='pokemon-name'>Poids : {pokemon.weight / 10} kg</p>

      <p className='pokemon-name'>
        URL de l'API :{' '}
        <a href={apiUrl}>{apiUrl}</a>
      </p>

      <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`} alt={name} />
      </div>
    </main>
  )
}