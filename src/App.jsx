import { useState } from "react";
import Confetti from "react-confetti";   // 🎉 Party popper
import "./styles.css";

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const { winner, line } = calculateWinner(board);

  function handleClick(index) {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = xIsNext ? "X" : "O";
    setBoard(newBoard);
    setXIsNext(!xIsNext);
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <div
      className="h-screen w-screen bg-cover bg-center flex flex-col items-center justify-center relative"
      style={{ backgroundImage: "url('bg.jpg')" }}
    >
      {/* 🎉 Show confetti only when there’s a winner */}
      {winner && <Confetti />}

      <div className="flex flex-col items-center bg-white/80 p-6 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold mb-4">Tic Tac Toe</h1>
        <div className="grid grid-cols-3 gap-2 relative">
          {board.map((cell, i) => (
            <button
              key={i}
              onClick={() => handleClick(i)}
              className={`w-24 h-24 border-2 border-gray-400 flex items-center justify-center 
                text-6xl font-bold 
                ${line?.includes(i) ? "bg-green-300" : "bg-white hover:bg-gray-200"}
              `}
            >
              {cell}
            </button>
          ))}
        </div>
        <div className="mt-4 text-lg font-semibold">
          {winner
            ? `Winner: ${winner}`
            : board.every(Boolean)
            ? "It's a draw!"
            : `Next Player: ${xIsNext ? "X" : "O"}`}
        </div>
        <button
          onClick={resetGame}
          className="mt-3 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Restart Game
        </button>
      </div>

      
      <footer className="absolute bottom-0 w-full text-center py-3 text-blue-950 text-sm">
        Made by <span className="font-semibold">Ife_Abdulsamad</span>
      </footer>
    </div>
  );
}

// 🔎 Helper function to check winner + winning line
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
    [0, 4, 8], [2, 4, 6]             // diagonals
  ];
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return { winner: null, line: null };
}

export default App;
