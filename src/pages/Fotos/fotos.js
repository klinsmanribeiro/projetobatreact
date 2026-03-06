import React from 'react';
import './fotos.css'
import Header from '../../components/header/header';
import Logo from '../../assets/midia/Batman-01.jpg'
import Footer from '../../components/footer/footer';

function Fotos() {

    return (
        <>
            <Header/>
            <img id='lo' src={Logo}/>
            <div id="texto-fotos-container">
                <div id="fotos-span">
                Algumas fotos destaques.
                </div>
            </div>

            <div id="photo-container">

                <a target="blank">
                    <div className="cards photo1"></div>
                </a>

                <a target="blank">
                    <div className="cards photo2"></div>
                </a>

                <a target="blank">
                    <div className="cards photo3"></div>
                </a>

                <a target="blank">
                    <div className="cards photo4"></div>
                </a>

                <a target="blank">
                    <div className="cards photo5"></div>
                </a>

                <a target="blank">
                    <div className="cards photo6"></div>
                </a>

            </div>
            <Footer/>

        </>
    )
}

export default Fotos;