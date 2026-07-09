import { useState } from 'react';
import ComponenteMultiple from './components/ComponenteMultiple';

const App = () => {
  const [euros, setEuros] = useState('');
  const [centigrados, setCentigrados] = useState('');
  const [ancho, setAncho] = useState('');
  const [alto, setAlto] = useState('');

  return (
    <div>
      <h1>Ejercicio Props - Renderizado Condicional</h1>
      
      <div>
        <h2>1. Conversor Euros a Dólares</h2>
        <label>Euros:</label>
        <input 
          type="number" 
          value={euros}
          onChange={(e) => setEuros(e.target.value)}
          placeholder="Ingresa euros"
        />
        <ComponenteMultiple opcion={1} dato1={euros} />
      </div>

      <hr />

      <div>
        <h2>2. Conversor Grados a Fahrenheit</h2>
        <label>Centígrados:</label>
        <input 
          type="number" 
          value={centigrados}
          onChange={(e) => setCentigrados(e.target.value)}
          placeholder="Ingresa centígrados"
        />
        <ComponenteMultiple opcion={2} dato1={centigrados} />
      </div>

      <hr />

      <div>
        <h2>3. Cálculo Superficie Rectángulo</h2>
        <label>Ancho:</label>
        <input 
          type="number" 
          value={ancho}
          onChange={(e) => setAncho(e.target.value)}
          placeholder="Ingresa ancho"
        />
        <label>Alto:</label>
        <input 
          type="number" 
          value={alto}
          onChange={(e) => setAlto(e.target.value)}
          placeholder="Ingresa alto"
        />
        <ComponenteMultiple opcion={3} dato1={ancho} dato2={alto} />
      </div>
    </div>
  );
};

export default App;
