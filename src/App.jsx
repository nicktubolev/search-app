import { useState } from "react";
import "./App.css";
import { getRandomArray } from "./utils/getRandomArray";
import { useForm } from "react-hook-form";
import { linearSearch } from "./utils/linearSearch";
import Block from "./components/UI/Block";
import { interpolationSearch } from "./utils/interpolationSearch";
import { fibonacciSearch } from "./utils/fibonacciSearch";
import { hashSearch } from "./utils/hashSearch";
import Header from "./components/Header";
import { useCreateHistoryMessage } from "./hooks/useCreateHistoryMessage";
import Square from "./components/UI/Square";
import { clearElementsStatus } from "./utils/clearElementsStatus";
import Button from "./components/UI/Button";
import { useEffect } from "react";

function App() {
  const [formData, setFormData] = useState();
  const [array, setArray] = useState();
  const [searchedIndex, setSearchedIndex] = useState();
  const [comparisonsNumber, setComparisonsNumber] = useState();
  const { createHistoryMessage } = useCreateHistoryMessage();

  const { register, watch, handleSubmit } = useForm();

  const onSubmit = (data) => {
  };

  useEffect(() => {
    const { unsubscribe } = watch((formData) => {
      if (formData.arraySize < 1000 && formData.arraySize > 0) {
        setFormData(formData);
        console.log(formData);
      }
    });

    return () => {
      unsubscribe();
    };
  }, [watch]);

  function generateArray() {
    const numbersArray = getRandomArray(formData ? formData?.arraySize : 20);
    const elementsArray = numbersArray.map((number) => ({
      status: "NOTCOMPARED",
      number: number,
    }));
    setArray(elementsArray);
    setSearchedIndex(undefined);
  }

  function handleSearch() {
    let result;
    setSearchedIndex(-1);
    if (formData?.searchValue) {
      switch (formData.method) {
        case "linear search":
          clearElementsStatus(array, setArray);
          result = linearSearch(array, formData.searchValue, setArray);
          setSearchedIndex(result.index);
          setComparisonsNumber(result.comparisons);
          createHistoryMessage("liner search", array, result.index);
          return;
        case "interpolation search":
          clearElementsStatus(array, setArray);
          result = interpolationSearch(array, formData.searchValue, setArray);
          console.log(result);
          setSearchedIndex(result.index);
          setComparisonsNumber(result.comparisons);
          createHistoryMessage("interpolation search", array, result.index);
          return;
        case "fibonacci search":
          clearElementsStatus(array, setArray);
          result = fibonacciSearch(array, formData.searchValue, setArray);
          setSearchedIndex(result.index);
          setComparisonsNumber(result.comparisons);
          createHistoryMessage("fibonacci search", array, result.index);
          return;
        case "hash search":
          clearElementsStatus(array, setArray);
          result = hashSearch(array, formData.searchValue, setArray);
          setSearchedIndex(result.index);
          setComparisonsNumber(result.comparisons);
          createHistoryMessage("hash search", array, result.index);
          return;
        default:
          break;
      }
    } else {
      console.log("searching value is not defined");
    }
  }

  return (
    <>
      <Header />
      <div className="flex gap-10 py-20">
        <div className="shrink-0 grow-0 w-[400px]">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4 w-[200px]"
          >
            <div className="flex gap-4 items-center">
              <label className="inline-block min-w-[120px]">Array size</label>
              <div>
                <input
                  className="w-60 inline-block p-2 bg-slate-200"
                  type="number"
                  min="1"
                  max="1000"
                  {...register("arraySize")}
                />
            {/* <Button onClick={generateArray} text={"Generate"} /> */}

              </div>
            </div>
            <Button onClick={generateArray} text={"Generate"} />
            <div className="flex gap-4 item-center justify-start">
              <label className="min-w-[120px]">Method for searching</label>
              <div className="flex items-center jsu">
                <select className="p-2 bg-slate-200" {...register("method")}>
                  <option value="linear search">linear search </option>
                  <option value="interpolation search">
                    interpolation search
                  </option>
                  <option value="fibonacci search">fibonacci search </option>
                  <option value="hash search">
                    hash-function method search
                  </option>
                </select>
              </div>
            </div>
            <div className="flex gap-4">
              <label className="min-w-[120px]">Enter searching value</label>
              <div>
                <input
                  type="number"
                  className="w-60 inline-block p-2 bg-slate-200"
                  min="0"
                  max="10000000000"
                  {...register("searchValue", { maxLength: 3 })}
                />
              </div>
            </div>
            <Button onClick={handleSearch} text={"Search"} />
          </form>
          <div className="mt-20 flex justify-center">
            {searchedIndex !== undefined ? (
              searchedIndex === -1 ? (
                <span className="italic">
                  Element does not exist in the array
                </span>
              ) : (
                <div className="flex gap-2 items-center">
                  <div className="italic">
                    position <span className="font-bold">{searchedIndex}</span>
                  </div>
                  <div>---{">"}</div>
                  <Square element={array[searchedIndex]} />
                  <div>comparisons: {comparisonsNumber}</div>
                </div>
              )
            ) : (
              <span></span>
            )}
          </div>
        </div>
        <div className="shrink grow flex items-center justify-center ">
          <div className="flex gap-8">
            <Block array={array} title={""} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
