import { useState } from 'react';
import paragraphs from './data/romeo-y-julieta.json';
import { Btn, Row } from './styled';

const App = () => {
  const [currentParagraph, setCurrentParagraph] = useState(0);

  const nextParagraph = () => {
    if (currentParagraph !== paragraphs.length - 1) {
      setCurrentParagraph(currentParagraph + 1);
    }
  }

  const prevParagraph = () => {
    if (currentParagraph !== 0) {
      setCurrentParagraph(currentParagraph - 1);
    }
  }

  return (
    <div>
      <h1>Memorizar Speech - Romeo y Julieta</h1>
      <p style={{ fontSize: '24px', fontWeight: 'bold', textAlign: 'center' }}>
        {paragraphs[currentParagraph]}
      </p>
      <div style={{ textAlign: 'center' }}>
        <p>Frase {currentParagraph + 1} de {paragraphs.length}</p>
      </div>
      <Row>
        <Btn onClick={prevParagraph}>Anterior</Btn>
        <Btn onClick={nextParagraph}>Siguiente</Btn>
      </Row>
    </div>
  );
};

export default App;
