import { useState } from 'react';
import ComponenteMultiple from './components/ComponenteMultiple';

const App = () => {

  const [dias, setDias] = useState(0);
  return <div>
    <h1>Ejercicio Viaje - Cálculo de Costes</h1>
    <label>Ingresa número de días:</label>
    <input 
      type="number" 
      onChange={e => setDias(e.target.value)} 
      placeholder="Ej: 5"
    />
    <ComponenteMultiple opcion={1} noches={dias} />
    <ComponenteMultiple opcion={2} noches={dias} />
  </div>;
};

export default App;
