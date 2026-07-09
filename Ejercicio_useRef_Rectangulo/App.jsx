import { useRef } from 'react';

const App = () => {
  const anchoRef = useRef();
  const altoRef = useRef();
  const resultadoRef = useRef();

  const calcular = () => {
    const anchoValue = anchoRef.current.value;
    const altoValue = altoRef.current.value;
    const r = anchoValue * altoValue;
    resultadoRef.current.innerHTML = r;
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      calcular();
    }
  }

  return <div>
    <h1>Cálculo de Superficie de Rectángulo</h1>
    <label>Ancho:</label>
    <input type="text" ref={anchoRef} placeholder="Ej: 10" onKeyPress={handleKeyPress} />
    
    <label>Alto:</label>
    <input type="text" ref={altoRef} placeholder="Ej: 5" onKeyPress={handleKeyPress} />
    
    <button onClick={calcular}>Enviar</button>
    
    <div>Resultado: <span ref={resultadoRef}>-</span> m²</div>
    <p>Fórmula: Ancho × Alto</p>
    <p>Ejemplo: 10 × 5 = 50 m²</p>
  </div>
};

export default App;
