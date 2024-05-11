import { useState } from "react";
import "./App.css";
import { getRandomArray } from "./utils/getRandomArray";
import { useForm } from "react-hook-form";
import { linearSearch } from "./utils/linearSearch";
import Block from "./components/UI/Block";
import { interpolationSearch } from "./utils/interpolationSearch";

function App() {
  const [formData, setFormData] = useState();
  const [array, setArray] = useState();
  const [searchedValues, setSearchedValues] = useState();

  const { register, handleSubmit } = useForm();
  const onSubmit = (data) => {
    setFormData(data);
  };

  function generateArray() {
    setArray(getRandomArray(formData ? formData?.arraySize : 20));
  }

  function handleSearch() {
    if (formData?.searchValue) {
      switch (formData.method) {
        case "linear search":
          setSearchedValues(linearSearch(array, formData.searchValue));
          return;
        case "interpolation search":
          setSearchedValues(interpolationSearch(array, formData.searchValue));
          return;

        default:
          break;
      }
    } else {
      console.log("searching value is not defined");
    }
  }

  return (
    <div className="flex gap-10">
      <div className="shrink grow basis-[400px]">
        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex gap-4 items-center">
            <label className="inline-block">Array size</label>
            <div>
              <input
                className="w-60 inline-block p-2"
                type="number"
                min="1"
                max="1000"
                {...register("arraySize")}
              />
            </div>
          </div>
          <div className="flex gap-4 item-center justify-start">
            <label>Method for searching</label>
            <div className="flex items-center">
              <select className="p-2" {...register("method")}>
                <option value="linear search">linear search </option>
                <option value="interpolation search">
                  interpolation search{" "}
                </option>
                <option value="fibonacci search">fibonacci search </option>
              </select>
            </div>
          </div>
          <div className="flex gap-4">
            <label>Enter searching value</label>
            <div>
              <input
                type="number"
                className="w-60 inline-block p-2"
                min="0"
                max="1000"
                {...register("searchValue")}
              />
            </div>
          </div>
          <button>Save</button>
        </form>
        <button onClick={generateArray}>Generate</button>
        <button onClick={handleSearch}>Search</button>
      </div>
      <div className="">
        <div className="flex gap-8">
          <Block array={array} title={"Values"} />
          <Block array={searchedValues} title={"Searched values"} />
        </div>
      </div>
    </div>
  );
}

export default App;
