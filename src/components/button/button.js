import React from 'react'
import './styles.css'

function Button({name, active, onClick }) {
    return (
        <div className='containerButton'>
        <button onClick={() => onClick(20)} className={active ? 'button' : 'disabledbutton'}>{name}</button>
        <span>Seus dados estão salvos conosco</span>
        </div>
        
    )
}

export default Button