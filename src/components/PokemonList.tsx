'use client'

import { useState } from 'react'
import Link from 'next/link'

interface PokemonItem {
  name: string
}

export default function PokemonList({ pokemons }: { pokemons: PokemonItem[] }) {
  const [search, setSearch] = useState('')

  const filteredPokemons = pokemons.filter(({ name }, index) =>
    name.toLowerCase().includes(search.toLowerCase()) ||
    String(index + 1) === search
  )

  return (
    <>
      <input
        type="text"
        placeholder="Rechercher un Pokémon..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredPokemons.map(({ name }) => {
          const index = pokemons.findIndex((pokemon) => pokemon.name === name)

          return (
            <li key={name}>
              <Link href={`/pokemon/${name}`}>
                <div>
                  <p>{index + 1}</p>
                  <p>{name}</p>
                  <img
                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`}
                    alt={name}
                  />
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    </>
  )
}