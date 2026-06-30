import { useEffect, useState } from 'react'
import './App.css'

const MAX_POKEMON = 1025

function App() {
  const [pokemon, setPokemon] = useState(null)
  const [banList, setBanList] = useState([])
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const getPokemon = async () => {
    setLoading(true)
    setMessage('')

    let foundPokemon = null
    let tries = 0

    while (!foundPokemon && tries < 10) {
      tries += 1
      const randomId = Math.floor(Math.random() * MAX_POKEMON) + 1
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`)
      const data = await response.json()

      const newPokemon = {
        name: data.name,
        image: data.sprites.other['official-artwork'].front_default,
        type: data.types[0].type.name,
        ability: data.abilities[0].ability.name,
        height: data.height,
        weight: data.weight,
      }

      const values = [
        newPokemon.name,
        newPokemon.type,
        newPokemon.ability,
        String(newPokemon.height),
        String(newPokemon.weight),
      ]

      const hasBannedValue = values.some((value) => banList.includes(value))

      if (!hasBannedValue) {
        foundPokemon = newPokemon
      }
    }

    if (foundPokemon) {
      setPokemon(foundPokemon)
      setHistory([foundPokemon, ...history])
    } else {
      setMessage('Could not find a Pokemon with the current ban list. Try removing something.')
    }

    setLoading(false)
  }

  useEffect(() => {
    getPokemon()
  }, [])

  const addBan = (value) => {
    if (!banList.includes(value)) {
      setBanList([...banList, value])
    }
  }

  const removeBan = (value) => {
    setBanList(banList.filter((item) => item !== value))
  }

  return (
    <div className="App">
      <h1>Veni Vici</h1>
      <p>Click discover to find a random Pokemon.</p>

      <button className="discover" onClick={getPokemon}>
        {loading ? 'Loading...' : 'Discover'}
      </button>

      {message && <p className="message">{message}</p>}

      {pokemon && (
        <div className="main-content">
          <div className="pokemon-card">
            <h2>{pokemon.name}</h2>
            <img src={pokemon.image} alt={pokemon.name} />

            <div className="attributes">
              <button onClick={() => addBan(pokemon.name)}>Name: {pokemon.name}</button>
              <button onClick={() => addBan(pokemon.type)}>Type: {pokemon.type}</button>
              <button onClick={() => addBan(pokemon.ability)}>Ability: {pokemon.ability}</button>
              <button onClick={() => addBan(String(pokemon.height))}>Height: {pokemon.height}</button>
              <button onClick={() => addBan(String(pokemon.weight))}>Weight: {pokemon.weight}</button>
            </div>
          </div>

          <div className="ban-list">
            <h2>Ban List</h2>
            {banList.length === 0 && <p>No banned values yet.</p>}
            {banList.map((item) => (
              <button key={item} onClick={() => removeBan(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="history">
        <h2>History</h2>
        {history.map((item, index) => (
          <div className="history-item" key={`${item.name}-${index}`}>
            <img src={item.image} alt={item.name} />
            <p>{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
