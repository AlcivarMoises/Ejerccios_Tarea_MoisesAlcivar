# Ejercicio useRef - Conversor Euros a Dólares

## 📝 Descripción del Ejercicio

Este ejercicio implementa un **conversor de euros a dólares** usando React y el hook `useRef`. 

### 🎯 Objetivo
Crear un componente que permita:
- Ingresar una cantidad en euros
- Convertir a dólares (considerando que 1 euro = 2 dólares)
- Mostrar el resultado en pantalla

## 💻 Tecnologías Usadas
- **React** - Librería de UI
- **useRef** - Hook para acceder directamente al DOM
- **Vite** - Bundler y servidor de desarrollo

## 📋 Estructura del Proyecto

```
Ejercicio_useRef_Euros/
├── App.jsx              # Componente principal con la lógica
├── main.jsx             # Punto de entrada de React
├── index.html           # Archivo HTML principal
├── vite.config.js       # Configuración de Vite
├── package.json         # Dependencias del proyecto
└── README.md            # Este archivo
```

## 🔍 Explicación del Código

### App.jsx
```javascript
import { useRef } from 'react';

const App = () => {
  const eurosRef = useRef();        // Referencia al input de euros
  const resultadoRef = useRef();    // Referencia al div de resultado

  const calcular = () => {
    const eurosValue = eurosRef.current.value;    // Obtener valor del input
    const dolares = eurosValue * 2;               // Convertir a dólares
    resultadoRef.current.innerHTML = dolares;     // Mostrar resultado
  }

  return <div>
    <input type="text" ref={eurosRef} />
    <button onClick={calcular}>Enviar</button>
    <div ref={resultadoRef}></div>
  </div>
};

export default App;
```

### Cómo Funciona

1. **eurosRef** - Referencia directa al input que captura el valor en euros
2. **resultadoRef** - Referencia al div donde se mostrará el resultado
3. **calcular()** - Función que:
   - Lee el valor del input usando `eurosRef.current.value`
   - Multiplica por 2 para convertir a dólares
   - Actualiza el innerHTML del resultado directamente

## 🚀 Cómo Ejecutar

### Instalación de Dependencias
```bash
npm install
```

### Servidor de Desarrollo
```bash
npm run dev
```

### Compilar para Producción
```bash
npm run build
```

### Vista Previa de Producción
```bash
npm run preview
```

## 📌 Concepto: useRef vs useState

| useRef | useState |
|--------|----------|
| No causa re-renders | Causa re-renders |
| Acceso directo al DOM | Manejo de estado |
| Ideal para valores que NO afectan UI | Ideal para valores que SÍ afectan UI |
| Se usa para capturar inputs | Se usa para controlar componentes |

En este ejercicio usamos `useRef` porque:
- Solo necesitamos leer el valor del input una vez
- No necesitamos que se actualice el componente con cada cambio
- Queremos acceso directo al DOM para obtener el valor

## ✨ Resultado Esperado

Cuando el usuario:
1. Ingresa un valor en euros (ej: 50)
2. Hace clic en "Enviar"
3. Ve el resultado en dólares (ej: 100)

---

**Ejercicio completado** ✅
