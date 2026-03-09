import Hero from "../components/Hero"
import Row from "../components/Row"
import movies from "../data/movies"

function Home(){

return(

<div>

<Hero/>

<Row title="Trending Now" movies={movies}/>

<Row title="Top Picks" movies={movies}/>

<Row title="Popular Movies" movies={movies}/>

</div>

)

}

export default Home