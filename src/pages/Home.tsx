import { useEffect, useState, type ChangeEvent } from "react";
import type { OmdbMovie } from "../types/omdb";
import MovieSearch from "../components/MovieSearch";


export default function Home() {
    
    
    const [search, setSearch] = useState('')
    const [movies, setMovies] = useState<OmdbMovie[]>([])

    //blir alltid maks 10 i resultat for nå
    const [searched, setSearched] = useState('')
    
    const apiKey = import.meta.env.VITE_API_KEY;
    const baseUrl = `https://www.omdbapi.com/?apikey=${apiKey}`;


    const getMovies = async () => {
        const jamesBondEffect = search || "James Bond"
        
        const response = await fetch(`${baseUrl}&s=${jamesBondEffect}`)
        const data = await response.json()
        
        if (data.Search) {
            setMovies(data.Search)
        }   else {
            setMovies([])
        }
        console.log(data);
    }

    useEffect(()=>{
        getMovies()
    },[])



    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
    }


    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        const minimumSearchInt = 3;
        if (search.length < minimumSearchInt) return;

        getMovies();
        setSearch('');
        setSearched(search);
    }

    return  (
        <main>
            <h1>Home: Movie Library</h1>
            <form onSubmit={handleSubmit}>
                <label>
                    Search for a movie:
                    <input
                        type="search"
                        placeholder="James Bond"
                        value={search}
                        onChange={handleChange}

                    />
                </label> 
                <button type="submit">Get Movies</button>
            </form>

            <section>
                <h2>Search results for {searched || "James Bond"}: {movies.length}</h2> 

                <MovieSearch movielist={movies} />
            </section>

            <footer className="footer">
                <p>API: Omdb</p>
            </footer>
        </main>
    )
}
