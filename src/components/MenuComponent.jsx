import {Carousel} from "../Carousel.js";
import {useNavigate} from "react-router";
import '../Accordion.css'

export const MenuComponent = () => {
    
    const borderStyle = {
        marginTop: 0,
        marginBottom: -2,
        borderTop: '2px solid #383230',
        borderBottom: '2px solid #383230',
        borderLeft: 'none',
        borderRight: 'none'
    };

    const getUrlLastSegment = (urlStr) => {
        const url = new URL(urlStr);
        const pathname = url.pathname;
        const segments = pathname.split("/");
        return segments.filter(segment => segment).at(-1);
    };
    
    const activeColor = '#DE473C';
    const simpleElemColor = '#383230';
    const carousel = new Carousel();
    const navigate = useNavigate();
    
    return (
        <>
            
            <div className='d-flex flex-column'>
            {
                carousel.menuItems.map((item, i) =>
                    <div key={i + 'div'}>
                        {
                            item.children &&
                            <div>
                                <button key={i} className='accordion'
                                        style={borderStyle}
                                        onClick={(e) => {
                                            let panel = e.currentTarget.nextElementSibling;
                                            if (e.currentTarget.classList.contains('active')) {
                                                e.currentTarget.classList.remove('active');
                                                panel.style.maxHeight = null;
                                            } else {
                                                e.currentTarget.classList.add('active');
                                                panel.style.maxHeight = panel.scrollHeight + "px";
                                            }
                                        }}
                                >
                                    {item.header}
                                </button>

                                <div key={i + 'div2'} className='d-flex flex-column panel'>
                                    {
                                        item.children.map((art, artI) =>
                                            <a key={artI + 'art'} 
                                               className='under-accordion' style={{marginBottom: '12px', marginTop: `${artI === 0 ? 12 : 0}px`,
                                                color: `${window.location.pathname.at(-1) == artI + 1 ? activeColor : simpleElemColor}`}}
                                               onClick={() => navigate(`arts/${art.index}`)}>{art.index} / {art.article}</a>)
                                    }
                                </div>
                            </div>
                        }
                        {
                            !item.children && 
                            <div>
                                <button key={i} className='simple-button'
                                        style={{
                                            marginTop: 0,
                                            marginBottom: -2,
                                            borderTop: '2px solid #383230',
                                            borderBottom: '2px solid #383230',
                                            borderLeft: 'none',
                                            borderRight: 'none',
                                            color: window.location.pathname === `/patsko-portfolio/${item.path}` ? activeColor : simpleElemColor,
                                        }}
                                        onClick={() => {
                                            navigate(`${item.path}`)
                                        }}
                                >
                                    {item.header}
                                </button>
                            </div>
                        }
                    </div>
                )
            }
            </div>
            
        </>
    );
}