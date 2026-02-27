import { useParams } from "react-router-dom"

export default function Movie() {
    const {movie} = useParams()
    return <h1>Movie Details for {movie}</h1>
}
