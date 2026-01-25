import {useEffect, useState} from "react";
import {useNavigate} from "react-router";
import Logo from "../assets/LOGO.svg"
import '../App.css'
import {MenuComponent} from "./MenuComponent.jsx";

export const LeftSide = () => {
    const [active, setActive] = useState("");
    const [visibility, setVisibility] = useState(true);
    const visStyle = {display: 'block'};
    const unvisStyle = {display: 'none'};

    const [activeIndex, setActiveIndex] = useState(null);
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const imgStyle = {
        cursor: 'pointer'
    }
    const accordionStyles = {
        container: {
            fontFamily: 'Arial, sans-serif'
        },
        accordion: {
            backgroundColor: '#fff',
            color: '#444',
            cursor: 'pointer',
            padding: '18px',
            width: '100%',
            border: 'none',
            textAlign: 'left',
            outline: 'none',
            fontSize: '15px',
            transition: 'background-color 0.4s'
        },
        accordionHover: {
            backgroundColor: '#ccc'
        },
        panel: {
            padding: '0 18px',
            backgroundColor: 'white',
            overflow: 'hidden',
            transition: 'max-height 0.2s ease-out'
        },
        content: {
            padding: '10px 0',
            margin: 0
        }
    };

    useEffect(() => {
        handleClick();
        switch (window.location.pathname) {
            case '/patsko-portfolio/arts/uploader':
                setVisibility(false);
                break;
            case '/patsko-portfolio/arts/site':
                setVisibility(false);
                break;
            case '/patsko-portfolio/arts/schedule':
                setVisibility(false);
                break;
            case '/patsko-portfolio/arts/avto':
                setVisibility(false);
                break;
            case '/patsko-portfolio/arts/puti':
                setVisibility(false);
                break;
            default:
                setVisibility(true);
                break;
        }
    }, [window.location.pathname]);

    const handleClick = () => {
        setActive(window.location.pathname);
    }

    function projectsNavigation() {
        navigate('/PortfolioSite');
        handleClick();
    }

    function aboutNavigation() {
        navigate('/PortfolioSite/about');
        handleClick();
    }

    function contactsNavigation() {
        navigate('/PortfolioSite/contacts');
        handleClick();
    }

    return (
        <>
            <div className='leftSideBar'>
                <div className='d-flex flex-row' style={{marginBottom: '30px', marginTop: '60px'}}>
                    <img src={Logo} alt='logo' className='logo' style={{cursor: 'pointer'}} onClick={() => {navigate('/patsko-portfolio');}}/>
                    <div className='d-flex align-items-center'>
                        <div>
                            <p className='fs44' style={{marginBottom: '-12px'}}>Александра</p>
                            <p className='fs44'>Пацко</p>
                        </div>
                    </div>
                </div>
                <MenuComponent/>
            </div>
        </>
    )
};