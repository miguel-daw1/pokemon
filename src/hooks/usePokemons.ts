import { useEffect, useState } from 'react'
import type { Pokemon } from "../types"

const usePokemons=()=>{
  //definir el estado inicial del input
    const [filtro, setFiltro]=useState("")
    const [pokemons,setPokemon]=useState<Pokemon[]>([])

    const traerPokemons = async()=>{
      try{
        const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon?limit=40")
        const datos = await respuesta.json()
        const listadoReal = datos.results.map((p:any, index:number)=>({
          id:index+1,
          nombreBase:p.name,
          nombreEvo:"pokemon shiny",
          imgBase: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index+1}.png`,
          imgEvo: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/${index+1}.png`,
          estado:false
        }))
        setPokemon(listadoReal)
      }
      catch(error){
        console.error("Error al traer los datos", error)
      }
    }
    
    useEffect(()=>{
      traerPokemons()
    },[]) 
    const evolucionar=(id:number)=>{
    setPokemon(prev =>prev.map(p=>p.id==id?{...p,estado:!p.estado}:p))
  }

  const PokemonFiltrado= pokemons.filter((p)=>{
    return p.nombreBase.toLocaleLowerCase().includes(filtro.toLowerCase());
    //return p.nombreBase == filtro
    // bulbasaur == Bulbasaur
    // bulbasaur.debeIncluir(filtro.enMinusculas)
  })
  return{
    pokemons:PokemonFiltrado,
    evolucionar,
    setFiltro
  }
}
export default usePokemons