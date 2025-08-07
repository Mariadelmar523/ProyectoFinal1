// src/components/Input.js
import React from 'react';

const Input = ({ type = 'text', name, placeholder, value, onChange, className = 'form-control', required = false }) => {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={className}
      required={required}
    />
  );
};

export default Input;
