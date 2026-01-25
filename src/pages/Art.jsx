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
            <img alt='art' src={require(`../${currentArt.photoUrl}`)} style={{maxWidth: '100%'}}/>
            <div style={{marginBottom: '20px'}}></div>
            <div className='d-flex justify-content-between'>
                <p className='fs36'>{currentArt.article}</p>
                <p className='fs36'>{currentArt.price}</p>
            </div>
            <div style={{marginBottom: '40px'}}></div>
            <div className='d-flex flex-row justify-content-end'>
                <div style={{marginRight: '4rem'}}>
                    <p className='fs16' style={{marginBottom: '-5px'}}>ГОД НАПИСАНИЯ</p>
                    <p className='fs20'>{currentArt.year}</p>
                </div>
                <div style={{marginRight: '4rem'}}>
                    <p className='fs16' style={{marginBottom: '-5px'}}>МАТЕРИАЛЫ</p>
                    <p className='fs20'>{currentArt.material}</p>
                </div>
                <div>
                    <p className='fs16' style={{marginBottom: '-5px'}}>РАЗМЕР</p>
                    <p className='fs20'>{currentArt.size}</p>
                </div>
            </div>
            <div style={{marginBottom: '40px'}}></div>
            <p className='fs24'>{currentArt.title}</p>
            <p className='fs20 fw-small'>{currentArt.titleText}</p>
            <div style={{marginBottom: '100px'}}></div>
            <div className='d-flex justify-content-between'>
                <a className='fs24 navigation-a-previous navigation-a' style={{textDecoration: 'none', color: '#383230'}}
                   onClick={() => navigate(`/patsko-portfolio/arts/${carousel.getPreviousArt(currentArt).index}`)}>Предыдущая работа</a>
                <a className='fs24 navigation-a-next navigation-a' style={{textDecoration: 'none', color: '#383230'}}
                   onClick={() => navigate(`/patsko-portfolio/arts/${carousel.getNextArt(currentArt).index}`)}>Следующая работа</a>
                <a className='fs24 navigation-a-top navigation-a' style={{textDecoration: 'none', color: '#383230'}}
                   onClick={() => window.scrollTo(0, 0)}>Наверх</a>
            </div>
            <div style={{marginBottom: '40px'}}></div>
        </>
    )
}