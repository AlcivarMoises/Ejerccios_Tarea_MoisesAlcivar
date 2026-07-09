import { useState, useEffect } from 'react';
import workoutsData from './data/routines';
import { Row, Grid2, Img, BtnLeft, BtnRight, Container, HeaderRow, Timer, ExerciseInfo, ControlButton } from './styled';

const App = () => {
  const timerTime = 30;
  
  const [currentWorkout, setCurrentWorkout] = useState(0);
  const [currentEx, setCurrentEx] = useState(0);
  const [counter, setCounter] = useState(timerTime);
  const [clockWorking, setClockWorking] = useState(false);

  const workout = workoutsData[currentWorkout];

  useEffect(() => {
    if (clockWorking) {
      if (counter > 0) {
        setTimeout(() => setCounter(counter - 1), 1000);
      } else if (currentEx < workout.routine.length - 1) {
        setTimeout(() => setCounter(timerTime), 1000);
        setCurrentEx(currentEx + 1);
      } else {
        setClockWorking(false);
        setCurrentEx(0);
      }
    } else {
      setCounter(timerTime);
      setCurrentEx(0);
    }
  }, [counter, clockWorking, currentEx, workout.routine.length]);

  const nextWorkout = () => {
    if (currentWorkout !== workoutsData.length - 1) {
      setCurrentWorkout(currentWorkout + 1);
      setCurrentEx(0);
      setClockWorking(false);
      setCounter(timerTime);
    }
  };

  const prevWorkout = () => {
    if (currentWorkout !== 0) {
      setCurrentWorkout(currentWorkout - 1);
      setCurrentEx(0);
      setClockWorking(false);
      setCounter(timerTime);
    }
  };

  const toggleTimer = () => {
    setClockWorking(!clockWorking);
  };

  return (
    <Container>
      <h1 style={{ textAlign: 'center' }}>Aplicación de Rutinas Deportivas</h1>
      
      <HeaderRow>
        <BtnLeft onClick={prevWorkout}>←</BtnLeft>
        <h2 style={{ margin: 0, fontSize: '28px' }}>{workout.title}</h2>
        <BtnRight onClick={nextWorkout}>→</BtnRight>
      </HeaderRow>

      <Timer>{counter}s</Timer>
      
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <ControlButton onClick={toggleTimer}>
          {clockWorking ? 'Pausar' : 'Iniciar'}
        </ControlButton>
      </div>

      <ExerciseInfo>
        Ejercicio: {workout.routine[currentEx].exercise} - {workout.routine[currentEx].reps} repeticiones
      </ExerciseInfo>

      <Row>
        <div>
          <h3>Ejercicio Actual:</h3>
          <img src={workout.routine[currentEx].img} alt={workout.routine[currentEx].exercise} />
        </div>
        
        <div>
          <h3>Todos los Ejercicios:</h3>
          <Grid2>
            {workout.routine.map((exercise, index) => (
              <Img
                key={index}
                src={exercise.img}
                alt={exercise.exercise}
                onClick={() => setCurrentEx(index)}
                active={index === currentEx}
                title={exercise.exercise}
              />
            ))}
          </Grid2>
        </div>
      </Row>
    </Container>
  );
};

export default App;
