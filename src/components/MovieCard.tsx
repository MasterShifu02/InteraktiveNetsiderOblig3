import { Link } from "react-router-dom";
import type { OmdbMovie } from "../types/omdb";

// bruker props for å sende data til komponenten, gjennom OmdbMovie type.
type MovieCardProps = {
    movie: OmdbMovie
};

// lager komponenten og destructurerer movie fra props
export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <article>
      <Link to={`/${movie.Title}`}>
        {movie.Poster !== 'N/A' ? (
          <img src={movie.Poster} alt={movie.Title} />
        ) : (
          <p>Ingen poster tilgjengelig</p>
        )}
        <h2>{movie.Title}</h2>
        <p>{movie.Year}</p>
      </Link>
    </article>
  )
}
