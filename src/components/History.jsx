export default function History({moves}) {
    return (
        <>
      <ol className="border border-gray-400 p-1 text-lg">
        {moves}
      </ol>
    </>
    )
}