import { useEffect, useState, type ChangeEvent } from "react";
import SearchHistory from "../components/SearchHistory";

export default function Home() {

const [search, setSearch] = useState('')
const storedHistory = localStorage.getItem('search')
const [focused, setFocused] = useState(false)

const [history, setHistory] = useState<string[]>(
  storedHistory ? JSON.parse(storedHistory) : []
)

console.log("Denne kommer fra storage, ", storedHistory)

const baseUrl = `https://www.omdbapi.com/?s=${search}&apikey=`
const apiKey = import.meta.env.VITE_API_KEY;

useEffect(() => {
    localStorage.setItem('search', JSON.stringify(history))
}, [history]);

    const getMovies = async () => {
        try 
        {
            const response = await fetch(`${baseUrl}${apiKey}&`)
            const data = await response.json()
            console.log(data)

        }
        catch (err) {
            console.error(err);
        }
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
    }


    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!search.trim()) return;

        getMovies();
        setHistory((prev) => [...prev, search]);
        setSearch('');
    }

    const handleFocus = () => {
        setFocused(true);
        console.log('Input fikk fokus');
    }

    const handleBlur = () => {
        setFocused(false);
        console.log('Input mistet fokus');
    }



    console.log(history);


    return  (
        <main>
            <h1>Welcome to the Movie App</h1>
            <form onSubmit={handleSubmit}>
                <label>
                    Søk etter film
                    <input
                        type="search"
                        placeholder="Search for a movie..."
                        value={search}
                        onChange={handleChange}
                        onFocus={handleFocus}
                        onBlur={handleBlur}


                    />
                </label> 
            {!focused ? <SearchHistory history={history} />: null}
                <button type="submit">Get Movies</button>
            </form>
        </main>
    )
}
