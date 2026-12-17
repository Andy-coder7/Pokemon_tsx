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
      <Link href="/pokemon">← Retour à la liste</Link>

      <h1>
       <p>id : {pokemon.id} </p>
        <p>nom : {pokemon.name} </p>
      </h1>

      <p>Taille : {pokemon.height / 10} m</p>
      <p>Poids : {pokemon.weight / 10} kg</p>

      <p>
        URL de l'API :{' '}
        <a href={apiUrl}>{apiUrl}</a>
      </p>

      <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`} alt={name} />

    </main>
  )
}