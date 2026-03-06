import React from "react";
import './header.css';
import { Link } from "react-router-dom";
import Logo from '../../assets/midia/logo.png';

function Header() {
    return (
        <header>
            <Link style={{textDecoration: 'none'}} to='/'>
                <img id='logo' src={Logo}/>
            </Link>

            <nav>
                <ul>
                    <Link style={{textDecoration: 'none'}} to='/'>
                        <li>Home</li>
                    </Link >
                    <Link style={{textDecoration: 'none'}} to='/contato'>
                        <li>Contato</li>
                    </Link>
                    <Link style={{textDecoration: 'none'}} to='/fotos'>
                        <li>Fotos</li>
                    </Link>
                    <Link style={{textDecoration: 'none'}} to='/comentarios'>
                        <li>Comentários</li>
                    </Link>
                    
                </ul>
            </nav>
        </header>
    )
}

export default Header;