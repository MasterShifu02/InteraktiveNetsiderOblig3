import { useParams } from "react-router-dom"
import { RealTitleSlugg } from "../components/Slugg";



export default function Movie() {
    const {movie} = useParams()

    if (typeof movie !== "string") {
        return <h1>Error, movie still in production</h1>
    } else {
        return <h1>This is the minimalistic details page for: {RealTitleSlugg(movie)}</h1>
    }
}
