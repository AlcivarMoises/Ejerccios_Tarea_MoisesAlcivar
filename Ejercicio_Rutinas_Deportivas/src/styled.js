import styled, { css } from 'styled-components';

export const Row = styled.div`
  display: grid;
  grid-template-columns: 50% 50%;
  max-width: 1200px;
  margin: auto;
  gap: 20px;
  img {
    width: 100%;
    cursor: pointer;
  }
`;

export const Grid2 = styled.div`
  display: grid;
  grid-template-columns: 50% 50%;
  gap: 20px;
`;

export const Img = styled.img`
  border: ${props => props.active ? '3px solid red' : '3px solid transparent'};
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    opacity: 0.8;
  }
`;

const Btn = css`
  display: inline-block;
  cursor: pointer;
  width: 30px;
  height: 30px;
  background-color: #667eea;
  color: white;
  border: none;
  border-radius: 50%;
  font-size: 20px;
  margin: 0 10px;
  padding: 5px;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #764ba2;
    transform: scale(1.1);
  }
`;

export const BtnLeft = styled.button`
  ${Btn}
`;

export const BtnRight = styled.button`
  ${Btn}
`;

export const Container = styled.div`
  max-width: 1200px;
  margin: auto;
  padding: 20px;
`;

export const HeaderRow = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
`;

export const Timer = styled.div`
  font-size: 48px;
  font-weight: bold;
  text-align: center;
  color: #667eea;
  margin: 20px 0;
  padding: 20px;
  background-color: #f0f0f0;
  border-radius: 10px;
  min-height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const ExerciseInfo = styled.div`
  text-align: center;
  font-size: 20px;
  font-weight: bold;
  margin: 20px 0;
  color: #2c3e50;
`;

export const ControlButton = styled.button`
  padding: 10px 20px;
  font-size: 16px;
  background-color: #667eea;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin: 10px;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #764ba2;
  }
  
  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;
