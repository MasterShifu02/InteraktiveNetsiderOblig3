export default function Home() {


const [search, setSearch] = useState('')

const baseUrl = `https://www.omdbapi.com/?t=james-bond&apikey=`
const apiKey = import.meta.env.VITE_OMDB_API_KEY

    const getMovies = async () => {
        try 
        {
            const response = await fetch('${baseUrl)${apiKey}&')
            const data = await response.json()
            console.log(data)

        }
        catch (err) {
            console.error(err);
        }
    }

    const handleChange = (e)=>{
        setSearch(e.target.value)
    }

    return  (
        <main>
            <h1>Welcome to the Movie App</h1>
            <form>
                <label>
                    Søk etter film
                    <input type="search" placeholder="Search for a movie..." />
                </label>
            </form>
            <button onClick={getMovies}>Get Movies</button>
        </main>
    )
}
