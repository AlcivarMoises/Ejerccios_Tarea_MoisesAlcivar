import { useRef } from 'react';

const App = () => {
  const centigradosRef = useRef();
  const resultadoRef = useRef();

  const calcular = () => {
    const centigradosValue = centigradosRef.current.value;
    if (centigradosValue === '' || isNaN(centigradosValue)) {
      resultadoRef.current.innerHTML = 'Ingresa un número válido';
      return;
    }
    const fahrenheit = (centigradosValue * 9/5) + 32;
    resultadoRef.current.innerHTML = fahrenheit;
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      calcular();
    }
  }

  return (
    <div>
      <h1>Conversor Grados Centígrados a Fahrenheit</h1>
      <label>Ingresa grados centígrados:</label>
      <input 
        type="number" 
        ref={centigradosRef} 
        placeholder="Ej: 20"
        onKeyPress={handleKeyPress}
      />
      <button onClick={calcular}>Enviar</button>
      <div>Resultado: <span ref={resultadoRef}>-</span> °F</div>
      <p>Fórmula: (°C × 9/5) + 32</p>
      <p>Ejemplo: 20°C = 68°F</p>
    </div>
  );
};

export default App;
