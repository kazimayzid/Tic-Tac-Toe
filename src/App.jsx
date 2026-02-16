import { useState } from "react";
import "./App.css";
import Board from "./components/Board";
import Games from "./components/Games";
import History from "./components/History";

function App() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [xIsNext, setXIsNext] = useState(true);
  const [currentMove, setCurrentMove] = useState(0)
  const currentSquares = history[currentMove];
  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares]
       setHistory(nextHistory)
        setXIsNext((prev) => !prev)
        setCurrentMove(nextHistory.length - 1)
  }

  function jumpTo(move) {
    setCurrentMove(move)
    setXIsNext(move % 2 === 0);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = `Go to the move # ${move}`
    } else {
      description = `Go to start the games`;
    }
    return (
      <li key={move} className="bg-gray-700 text-white mb-1 p-1 rounded-sm">
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    )
    })

  return (
    <>
      <Games>
        <div className="flex justify-center p-4">
          <div>
            <Board
              squares={currentSquares}
              xIsNext={xIsNext}
              onPlay={handlePlay}
            />
          </div>
          <div>
            <History moves={moves}/>
          </div>
        </div>
      </Games>
    </>
  );
}

export default App;
