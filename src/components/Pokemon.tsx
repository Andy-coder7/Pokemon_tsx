export default async function Pokemon() {
  const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100')
  const { results } = await res.json()

  return results.map(({ name }: { name: string }, index: number) => (
    <div key={index}>
      <p>{index + 1}</p>
      <p>{name}</p>
      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`}
        alt={name}
      />
    </div>
  ))
}