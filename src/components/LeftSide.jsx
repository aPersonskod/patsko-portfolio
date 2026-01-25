import {useEffect, useState} from "react";
import {useNavigate} from "react-router";
import {useWindowSize} from '@react-hook/window-size'
import {MenuComponent} from "./MenuComponent.jsx";
import Hamburger from 'hamburger-react';
import Collapse from 'react-bootstrap/Collapse';
import Logo from "../assets/LOGO.svg";
import '../App.css';

export const LeftSide = () => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const [width, height] = useWindowSize()

    useEffect(() => {
        if(width > 1200) setIsOpen(true);
    }, [width]);
    
    return (
        <>
            <div className='leftSideBar'>
                <div className='adaptive'>
                    <div className='d-flex flex-row' style={{marginBottom: '30px', marginTop: '60px'}}>
                        <img src={Logo} alt='logo' className='logo' style={{cursor: 'pointer'}} onClick={() => {navigate('/patsko-portfolio');}}/>
                        <div className='d-flex align-items-center'>
                            <div>
                                <p className='fs44' style={{marginBottom: '-12px'}}>Александра</p>
                                <p className='fs44'>Пацко</p>
                            </div>
                        </div>
                    </div>
                    <div className='hamburger' style={{marginBottom: '30px', marginTop: '75px'}}>
                        <Hamburger toggled={isOpen} toggle={setIsOpen} />
                    </div>
                </div>
                <Collapse in={isOpen}>
                    <div id="hamburger-collapse">
                        <MenuComponent/>
                    </div>
                </Collapse>
            </div>
        </>
    )
};