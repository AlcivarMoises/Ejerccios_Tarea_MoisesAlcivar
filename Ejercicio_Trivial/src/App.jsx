import { useState } from 'react';
import questions from './data/questions';
import { shuffleArray } from './Utils';
import {
  Container,
  Row,
  QuestionTxt,
  Img,
  Box,
  Popup,
  Title
} from './styled';

const App = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [visible, setVisible] = useState(false);
  const [attempts, setAttempts] = useState(2);

  const q = shuffleArray(questions);
  const question = q[currentQuestion];
  const shuffledAnswers = shuffleArray(question.answers);

  const clickedAnswer = (isRight) => {
    if (isRight) {
      if (currentQuestion < q.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setVisible(true);
      }
    } else {
      if (attempts > 1) {
        setAttempts(attempts - 1);
        if (currentQuestion > 0) {
          setCurrentQuestion(currentQuestion - 1);
        }
      } else {
        setVisible(true);
      }
    }
  };

  const resetGame = () => {
    setCurrentQuestion(0);
    setVisible(false);
    setAttempts(2);
  };

  return (
    <Container>
      <Title>🎯 Trivial Game</Title>
      
      <div style={{ marginBottom: '20px', textAlign: 'center' }}>
        <p><strong>Pregunta {currentQuestion + 1} de {q.length}</strong></p>
        <p><strong>Intentos restantes: {attempts}</strong></p>
      </div>

      <Row>
        <div>
          <Img src={question.img} alt={question.question} />
        </div>

        <Box>
          <QuestionTxt>{question.question}</QuestionTxt>
          <div>
            {shuffledAnswers.map((obj, index) => (
              <p key={index}>
                <button onClick={() => clickedAnswer(obj.isRight)}>✓</button>
                {obj.txt}
              </p>
            ))}
          </div>
        </Box>
      </Row>

      <Popup visible={visible}>
        <div>
          <h1>🎉 ¡Ganaste!</h1>
          <p>¡Felicitaciones! Has completado el trivial correctamente.</p>
          <button onClick={resetGame}>Volver a Empezar</button>
        </div>
      </Popup>
    </Container>
  );
};

export default App;
