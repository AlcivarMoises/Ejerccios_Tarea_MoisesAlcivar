import styled from 'styled-components';

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: 50% 50%;
  max-width: 1000px;
  margin: 0 auto;
  align-items: center;
  gap: 30px;
`;

export const QuestionTxt = styled.h2`
  font-size: 24px;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
  text-align: center;
  margin-bottom: 20px;
  color: #333;
`;

export const Img = styled.img`
  width: 100%;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
`;

export const Box = styled.div`
  padding: 20px;
  
  p {
    margin: 15px 0;
    display: flex;
    align-items: center;
    font-size: 16px;
    
    button {
      margin-right: 10px;
      padding: 8px 16px;
      background-color: #4CAF50;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: bold;
      transition: background-color 0.3s ease;
      
      &:hover {
        background-color: #45a049;
      }
    }
  }
`;

export const Popup = styled.div`
  display: ${(props) => (props.visible ? 'flex' : 'none')};
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.7);
  justify-content: center;
  align-items: center;
  z-index: 1000;
  
  div {
    background-color: white;
    padding: 40px;
    border-radius: 8px;
    text-align: center;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
    
    h1 {
      color: #4CAF50;
      margin-bottom: 20px;
      font-size: 32px;
    }
    
    p {
      font-size: 18px;
      margin-bottom: 30px;
      color: #333;
    }
    
    button {
      padding: 12px 30px;
      background-color: #4CAF50;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: bold;
      font-size: 16px;
      transition: background-color 0.3s ease;
      
      &:hover {
        background-color: #45a049;
      }
    }
  }
`;

export const Title = styled.h1`
  text-align: center;
  color: #333;
  margin-bottom: 30px;
  font-size: 36px;
`;
