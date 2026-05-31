import React from "react";
import '../styles/MyButton.css';

const MyButton =({text, onClick, type="button" ,variant="primary" , disabled= false}) =>{
    return(
        <button type={type}
            className={`my-btn my-btn-${variant}`}
            onClick={onClick}
            disabled={disabled}
        >
            {text}
        </button>
    );
}

export default MyButton;