import { useState } from "react";
import Square from "./Square";


export default function Board({squares,xIsNext,onPlay}) {
    

    const winner = calculateWinner(squares);
    let status;

    if (winner) {
      status = `Winner: ${winner}`
    } else {
      status = "Next Player " + (xIsNext ? "X" : "O")
    }
    function handleSquareClick(i) {
       if (squares[i] || winner) {
          return;
         }
         const nextSquares = squares.slice()
        if (xIsNext) {
            nextSquares[i] = 'x'
        } else {
            nextSquares[i] = "o"
        }
        onPlay(nextSquares)
       
    }
    return <>
     <div className="flex">
        <Square value={squares[0]} onSquaresClick={() => handleSquareClick(0)}/>
        <Square value={squares[1]} onSquaresClick={() => handleSquareClick(1)}/>
        <Square value={squares[2]} onSquaresClick={() => handleSquareClick(2)}/>
     </div>
     <div className="flex">
        <Square value={squares[3]} onSquaresClick={() => handleSquareClick(3)}/>
        <Square value={squares[4]} onSquaresClick={() => handleSquareClick(4)}/>
        <Square value={squares[5]} onSquaresClick={() => handleSquareClick(5)}/>
     </div>
     <div className="flex">
        <Square value={squares[6]} onSquaresClick={() => handleSquareClick(6)}/>
        <Square value={squares[7]} onSquaresClick={() => handleSquareClick(7)}/>
        <Square value={squares[8]} onSquaresClick={() => handleSquareClick(8)}/>
     </div>
     <h1>{status}</h1>
    </>
}

function calculateWinner(squares) {
   const lines = [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [0,3,6],
      [1,4,7],
      [2,5,8],
      [0,4,8],
      [2,4,6]
   ];

   for (let index = 0; index < lines.length; index++) {
      const [a,b,c] = lines[index]
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
         return squares[a]
      }
      
   }
   return null
}