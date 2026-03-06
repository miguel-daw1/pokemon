//importaar las imagenes
import { pikachu,raichu,clefairy,cleffa } from '../assets'
import type { Pokemon } from '../types'

const POKEMON_MOCK:Pokemon[]=[
    {
    id:1,
    nombreBase:"Pikachu",
    nombreEvo:"Raichu",
    imgBase:pikachu,
    imgEvo:raichu,
    estado:false,
    },
    {
    id:2,
    nombreBase:"Cleffa",
    nombreEvo:"Clefairy",
    imgBase:cleffa,
    imgEvo:clefairy,
    estado:false,
    }
]
export default POKEMON_MOCK