import { useState } from 'react';
import story from './data/story';
import {
  AppContainer,
  GameFrame,
  SceneImage,
  TextPanel,
  Title,
  StoryText,
  Hotspot,
  Hint,
} from './styled';

const App = () => {
  const [sceneId, setSceneId] = useState('inicio');
  const scene = story[sceneId];

  const changeScene = (nextScene) => {
    setSceneId(nextScene);
  };

  return (
    <AppContainer>
      <GameFrame>
        <SceneImage src={scene.image} alt={scene.title} />

        {scene.areas.map((area) => (
          <Hotspot
            key={area.label}
            type="button"
            title={area.label}
            aria-label={area.label}
            $x={area.x}
            $y={area.y}
            $width={area.width}
            $height={area.height}
            onClick={() => changeScene(area.nextScene)}
          />
        ))}

        <TextPanel>
          <Title>{scene.title}</Title>
          <StoryText>{scene.text}</StoryText>
          <Hint>Pulsa sobre los recuadros rojos para continuar.</Hint>
        </TextPanel>
      </GameFrame>
    </AppContainer>
  );
};

export default App;
