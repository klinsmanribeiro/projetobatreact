import React from "react";
import './styles.css'
import Logo from '../../assets/midia/logo.png'
import { FaInstagram, FaLinkedinIn, FaFacebookF, FaGithub} from "react-icons/fa";

function Footer(){

    return(
        <>
        <footer>
            <img id="logo-footer" src={Logo}/>
            <span>Desenvolvido Klinsman Ribeiro</span>

            <div id="icons-footer">

                <a href="https://www.instagram.com/klinsribeiro/" target="_blank">
                   <FaInstagram className={'icon'}/>
                </a>

                <a href="https://www.facebook.com/klinsmanaguiar.ribeiro" target="_blank">
                    <FaFacebookF className={'icon'}/>
                </a>

                <a href="https://github.com/klinsmanribeiro" target="_blank">
                    <FaGithub className={'icon'}/>
                </a>

                <a href="https://www.linkedin.com/in/klinsman-aguiar-ribeiro-4a3902179/" target="_blank">
                    <FaLinkedinIn className={'icon'}/>
                </a>

            </div>
        </footer>

        
        </>
        
    )
}

export default Footer;