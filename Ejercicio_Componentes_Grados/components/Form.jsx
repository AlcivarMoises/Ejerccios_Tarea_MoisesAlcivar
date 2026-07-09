import { useState } from 'react';

const Form = () => {
  const [centigrados, setCentigrados] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');

  const calcular = () => {
    if (centigrados === '' || isNaN(centigrados)) {
      setFahrenheit('Ingresa un número válido');
      return;
    }
    const resultado = (centigrados * 9/5) + 32;
    setFahrenheit(resultado);
  }

  const handleChange = (e) => {
    setCentigrados(e.target.value);
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      calcular();
    }
  }

  return (
    <div>
      <h1>Conversor Grados Centígrados a Fahrenheit (Componente)</h1>
      <label>Ingresa grados centígrados:</label>
      <input 
        type="number" 
        value={centigrados}
        onChange={handleChange}
        onKeyPress={handleKeyPress}
        placeholder="Ej: 20"
      />
      <button onClick={calcular}>Enviar</button>
      <div>Resultado: {fahrenheit} °F</div>
      <p>Fórmula: (°C × 9/5) + 32</p>
      <p>Ejemplo: 20°C = 68°F</p>
    </div>
  );
};

export default Form;
