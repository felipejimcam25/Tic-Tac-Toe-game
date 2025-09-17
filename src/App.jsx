import { useState } from 'react'
import './App.css'
import confetti from 'canvas-confetti'
import { Square } from './components/Square.jsx';
import { TURNS } from './constants.js';
import { WinnerModal } from './components/WinnerModal.jsx';
import { checkWinner, checkEndGame } from './logic/board.js';


function App() {


  const [board, setBoard] = useState(()=>{
      const getBoardFromLS = window.localStorage.getItem('board')
      return getBoardFromLS ? JSON.parse(getBoardFromLS) : Array(9).fill(null)
    }
  );
  
  const [turn, setTurn] = useState(() => {
      const getTurnFormLS = window.localStorage.getItem('turn');
      return getTurnFormLS ?? TURNS.X;
    }
  )

  //STATE TO VALIDATE IF SOMEONE WINs OR THERE'S A DRAW
  const [winner, setWinner] = useState(null);



  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setTurn(TURNS.X)
    setWinner(null);

    window.localStorage.removeItem('board')
    window.localStorage.removeItem('turn')
  }

  const updateBoard = (index) => {
    //VALIDATION TO VERIFY IF THE SPACE OR SQUARE HAS SOMETHING INSIDE AND IF TRUE THEN DON'T OVERWRITE THERE
    if(board[index] || winner) return
    //UPDATE THE BOARD 
    const newBoard = [...board]
    newBoard[index] = turn
    setBoard(newBoard);
    //CHANGE THE TURN 
    const newTurn = turn === TURNS.X ? TURNS.O : TURNS.X;
    setTurn(newTurn);

    //SAVE GAME AT LOCALSTORAGE
    window.localStorage.setItem('board', JSON.stringify(newBoard));
    window.localStorage.setItem('turn', turn);

    //CHECK IF THERE IS A WINNER
    const newWinner = checkWinner(newBoard);
    if (newWinner) {
      confetti();
      setWinner(newWinner);
    }else if(checkEndGame(newBoard)){
      setWinner(false);
    }
  }

  return (
    <main className='board'>
      <h1>TIC TAC TOE</h1>
      <button onClick={resetGame}>Reset Game</button>
      <section className='game'>
        {
          board.map((square, index) => {
            return (
              <Square 
                key={index}
                index={index}
                updateBoard={updateBoard}
              >
                {square}
              </Square>
            )
          })  
        }
      </section>
      <section className='turn'>
        <Square isSelected={turn === TURNS.X}>{TURNS.X}</Square>
        <Square isSelected={turn === TURNS.O} >{TURNS.O}</Square>
      </section>
      
      <WinnerModal resetGame={resetGame} winner={winner} />
    </main>
  )
}

export default App
