// src/components/Button.js
import React from 'react';

const Button = ({ text, onClick, type = 'button', className = 'btn btn-primary', disabled = false }) => {
  return (
    <button 
      type={type} 
      className={`btn ${className}`} 
      onClick={onClick} 
      disabled={disabled}
    >
      {text}
    </button>
  );
};

export default Button;
