const Square = ({element}) => {
  return (
    <div className={`w-16 h-16 ${element.status === 'COMPARED' ? 'bg-red-300' : element.status === 'FOUNDED' ? 'bg-green-300' : 'bg-slate-600'}  flex justify-center items-center text-white`}>
      {element.number}
    </div>
  )
};

export default Square
