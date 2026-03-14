import { Link } from "react-router-dom";
import type { OmdbMovie } from "../types/omdb";
import { UrlTitleSlugg } from "./Slugg";

type MovieCardProps = {
    movie: OmdbMovie
};


export default function MovieCard({ movie }: MovieCardProps) {

let Poster = movie.Poster;
const placeholder = "https://placehold.co/400";
const posterNotAvailable = "N/A";

if (Poster === posterNotAvailable) {
    Poster = placeholder
}   else {
    Poster
}

  return (
    <article className="MovieCard">
      <Link to={`/${UrlTitleSlugg(movie.Title)}`}>
        <h1>{movie.Title}</h1>
        <h2>From Year: {movie.Year}</h2>
        <img src={Poster} onError={(e) => { e.currentTarget.src = placeholder }} />

      </Link>
    </article>
  )
}
