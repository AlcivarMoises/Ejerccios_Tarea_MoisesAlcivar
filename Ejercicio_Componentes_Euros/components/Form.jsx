import { useState } from 'react';

const Form = () => {
  const [euros, setEuros] = useState('');
  const [dolares, setDolares] = useState('');

  const calcular = () => {
    if (euros === '' || isNaN(euros)) {
      setDolares('Ingresa un número válido');
      return;
    }
    const resultado = euros * 2;
    setDolares(resultado);
  }

  const handleChange = (e) => {
    setEuros(e.target.value);
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      calcular();
    }
  }

  return (
    <div>
      <h1>Conversor Euros a Dólares (Componente)</h1>
      <label>Ingresa cantidad en Euros:</label>
      <input 
        type="number" 
        value={euros}
        onChange={handleChange}
        onKeyPress={handleKeyPress}
        placeholder="Ej: 50"
      />
      <button onClick={calcular}>Enviar</button>
      <div>Resultado: {dolares} Dólares</div>
      <p>Fórmula: Euros × 2</p>
      <p>Ejemplo: 50 Euros = 100 Dólares</p>
    </div>
  );
};

export default Form;
