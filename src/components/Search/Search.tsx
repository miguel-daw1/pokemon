import "./Search.css"

interface Props{
    alEscribir:(valor:string)=>void
}
function Search({alEscribir}:Props){
    return(
        <input type="text"
        className="search"
        placeholder="Busca tu pokemon"
        onChange={(e)=>alEscribir(e.target.value)}
        />
    )
}
export default Search