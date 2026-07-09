import { useRef } from 'react';

const App = () => {
  const eurosRef = useRef();
  const resultadoRef = useRef();

  const calcular = () => {
    const eurosValue = eurosRef.current.value;
    if (eurosValue === '' || isNaN(eurosValue)) {
      resultadoRef.current.innerHTML = 'Ingresa un número válido';
      resultadoRef.current.style.color = '#e74c3c';
      return;
    }
    const dolares = eurosValue * 2;
    resultadoRef.current.innerHTML = `💵 ${dolares} Dólares`;
    resultadoRef.current.style.color = '#27ae60';
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      calcular();
    }
  }

  return (
    <div>
      <h1>Conversor Euros a Dólares</h1>
      <label>Ingresa cantidad en Euros:</label>
      <input 
        type="number" 
        ref={eurosRef} 
        placeholder="Ej: 50"
        onKeyPress={handleKeyPress}
      />
      <button onClick={calcular}>Enviar</button>
      <div>Resultado: <span ref={resultadoRef}>-</span> Dólares</div>
      <p>Fórmula: Euros × 2</p>
      <p>Ejemplo: 50 Euros = 100 Dólares</p>
    </div>
  );
};

export default App;
