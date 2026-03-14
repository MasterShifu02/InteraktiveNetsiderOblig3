import MovieCard from "../components/MovieCard";
import type { OmdbMovie } from "../types/omdb";

type MovieSearchProps = {
    movielist: OmdbMovie[]
};

export default function MovieSearch({ movielist }: MovieSearchProps) {
    return (
        <section>
            {movielist.map((movie) => (
                <MovieCard key={movie.Title} movie={movie} />
                
            ))}
        </section>
    )
}