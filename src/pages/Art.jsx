import {useLoaderData} from "react-router";
import {Carousel} from "../Carousel.js";
import {useNavigate} from "react-router";

export async function artLoader({ params }) {
/*    const response = await fetch(`https://api.example.com/users/${params.username}`);
    if (!response.ok) {
        throw new Error("User not found");
    }
    return response.json();*/
    let carousel = new Carousel();
    return carousel.arts.find(x => x.index == params.artIndex);
}

export const Art = () => {
    const currentArt = useLoaderData();
    const navigate = useNavigate();
    const carousel = new Carousel();
    
    if (!currentArt) {return <h2>Art not found !!!</h2>}
    return (
        <>
            <h1>{currentArt.article}</h1>
            <h1>{currentArt.index} art !!!</h1>
            <button onClick={() => navigate(`/patsko-portfolio/arts/${carousel.getPreviousArt(currentArt).index}`)}>Previous</button>
            <button onClick={() => navigate(`/patsko-portfolio/arts/${carousel.getNextArt(currentArt).index}`)}>Next</button>
        </>
    )
}