import styled, { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: Arial, Helvetica, sans-serif;
    background: #111111;
    color: #ffffff;
  }
`;

export const AppContainer = styled.main`
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 20px;
  background: #111111;
`;

export const GameFrame = styled.section`
  position: relative;
  width: min(100%, 1000px);
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border: 3px solid #ffffff;
  background: #222222;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.45);

  @media (max-width: 700px) {
    aspect-ratio: 9 / 14;
  }
`;

export const SceneImage = styled.img`
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
`;

export const TextPanel = styled.article`
  position: absolute;
  left: 24px;
  right: 24px;
  bottom: 24px;
  padding: 18px 20px;
  background: rgba(0, 0, 0, 0.74);
  border: 2px solid rgba(255, 255, 255, 0.75);

  @media (max-width: 700px) {
    left: 12px;
    right: 12px;
    bottom: 12px;
    padding: 14px;
  }
`;

export const Title = styled.h1`
  margin: 0 0 8px;
  font-size: clamp(1.3rem, 2.2vw, 2.1rem);
`;

export const StoryText = styled.p`
  margin: 0;
  font-size: clamp(1rem, 1.6vw, 1.25rem);
  line-height: 1.45;
`;

export const Hint = styled.p`
  margin: 10px 0 0;
  font-size: 0.9rem;
  color: #ffd966;
`;

export const Hotspot = styled.button`
  position: absolute;
  left: ${(props) => props.$x}%;
  top: ${(props) => props.$y}%;
  width: ${(props) => props.$width}%;
  height: ${(props) => props.$height}%;
  border: 3px solid #ff2b2b;
  background: rgba(255, 43, 43, 0.12);
  cursor: pointer;
  transition: background 0.2s, transform 0.2s;

  &:hover,
  &:focus-visible {
    background: rgba(255, 43, 43, 0.28);
    transform: scale(1.02);
    outline: none;
  }
`;
