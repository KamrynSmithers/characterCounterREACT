import React from 'react';
import './App.css'
import { CharacterCounter } from './components/CharacterCounter/CharacterCounter';



function App() {
  return (
    <CharacterCounter 
      minWords={25} 
      maxWords={100}
      targetReadingTime={0.5}
    />
  );
}


export default App
