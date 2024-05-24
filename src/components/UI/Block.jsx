import Square from "./Square";

const Block = ({ array, title }) => {
  return (
    <div className="">
      <h3>{title}</h3>
      <div className="w-[100%] max-h-[70vh] overflow-y-auto flex flex-wrap gap-4">
        {array?.length ? (
          array.map((element) => <Square element={element} />)
        ) : (
          <h2 className="italic">No data. Please, generate new array.</h2>
        )}
      </div>
    </div>
  );
};

export default Block;
