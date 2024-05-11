import Square from "./Square";

const Block = ({array, title}) => {
  return (
    <div>
      <h3>{title}</h3>
      <div className="w-[400px] overflow-hidden text-ellipsis flex flex-wrap gap-4">
        {array?.length ?
        array.map((element) => (
          <Square number={element} />
        ))
        : <h2>No data</h2>
        }
      </div>
    </div>
  );
};

export default Block;
