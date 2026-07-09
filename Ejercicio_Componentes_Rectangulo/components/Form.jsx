import { useState } from 'react';

const Form = () => {
  const [ancho, setAncho] = useState('');
  const [alto, setAlto] = useState('');
  const [resultado, setResultado] = useState('');

  const calcular = () => {
    if (ancho === '' || alto === '' || isNaN(ancho) || isNaN(alto)) {
      setResultado('Ingresa números válidos');
      return;
    }
    const r = ancho * alto;
    setResultado(r);
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      calcular();
    }
  }

  return (
    <div>
      <h1>Cálculo de Superficie de Rectángulo (Componente)</h1>
      <label>Ancho:</label>
      <input 
        type="number" 
        value={ancho}
        onChange={(e) => setAncho(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Ej: 10"
      />
      <label>Alto:</label>
      <input 
        type="number" 
        value={alto}
        onChange={(e) => setAlto(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Ej: 5"
      />
      <button onClick={calcular}>Enviar</button>
      <div>Resultado: {resultado} m²</div>
      <p>Fórmula: Ancho × Alto</p>
      <p>Ejemplo: 10 × 5 = 50 m²</p>
    </div>
  );
};

export default Form;
