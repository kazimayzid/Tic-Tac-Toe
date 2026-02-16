
export default function Square({value, onSquaresClick}) {


  
  return (
    <>
      <button
        onClick={onSquaresClick}
        className="bg-white border border-gray-400 h-12 w-12 m-1 leading-9 text-lg cursor-pointer"
      >
        {value}
      </button>
    </>
  );
}
