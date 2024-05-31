import React, { Component } from "react";
import "./App.css";
import Block from "./components/UI/Block";
import Header from "./components/Header";
import Square from "./components/UI/Square";
import Button from "./components/UI/Button";
import { searchMethods } from "./utils/SearchMethods";
import { hooks } from "./hooks/Hooks";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      formData: {
        arraySize: 20,
        method: "linear search",
        searchValue: ""
      },
      array: [],
      searchedIndex: undefined,
      comparisonsCount: 0
    };
  }

  handleInputChange = (event) => {
    const { name, value } = event.target;
    console.log(name)
    this.setState({
      formData: {
        ...this.state.formData,
        [name]: value
      }
    });
  };

  isValidInput = (variant) => {
    let input;
    switch(variant) {
      case "arraySize":
         input  = +this.state.formData.arraySize
        if (
          Number.isInteger(input) &&
          input <=   1000 &&
          input >= 0
        ) return true;
        break;
      case "searchValue":
         input = +this.state.formData.searchValue
        if(Number.isInteger && input >= 0 ) return true
        break;
        default: 
        return false
    }
    return false
  }

  generateArray = () => {
    if(!this.isValidInput("arraySize")) return
    const numbersArray = hooks.getRandomArray(this.state.formData.arraySize || 20);
    const elementsArray = numbersArray.map((number) => ({
      status: "NOTCOMPARED",
      number: number
    }));
    this.setState({ array: elementsArray, searchedIndex: undefined });
  };

  handleSearch = () => {
    if(!this.isValidInput("searchValue")) return
    const { formData, array } = this.state;
    if (!formData.searchValue) {
      console.log("searching value is not defined");
      return;
    }

    hooks.clearElementsStatus(array, this.setArray);
    let result;
    this.setState({ searchedIndex: -1 });

    switch (formData.method) {
      case "linear search":
        result = searchMethods.linearSearch(array, formData.searchValue, this.setArray);
        break;
      case "interpolation search":
        result = searchMethods.interpolationSearch(array, formData.searchValue, this.setArray);
        break;
      case "fibonacci search":
        result = searchMethods.fibonacciSearch(array, formData.searchValue, this.setArray);
        break;
      case "hash search":
        result = searchMethods.hashSearch(array, formData.searchValue, this.setArray);
        break;
      default:
        return;
    }

    this.setState({
      searchedIndex: result.index,
      comparisonsCount: result.comparisons
    });

    console.log('suppose to create history message')
    const {createHistoryMessage} = hooks.useCreateHistoryMessage();
    createHistoryMessage(formData.method, array, result.index, result.comparisons)
  };

  setArray = (newArray) => {
    this.setState({ array: newArray });
  };

  setData = (newData) => {
    this.setState({formData: newData})
  }

  setSearchedIndex = (newSearchedIndex) => {
    this.setState({searchedIndex: newSearchedIndex})
  }

  setComparisons = (newComparisonsCount) => {
    this.setState({comparisonsCount: newComparisonsCount})
  }

  render() {
    const { array, searchedIndex, comparisonsCount, formData } = this.state;

    return (
      <>
        <Header />
        <div className="flex gap-10 py-20">
          <div className="shrink-0 grow-0 w-[400px]">
            <form className="flex flex-col gap-4 w-[200px]" onSubmit={(e) => e.preventDefault()}>
              <div className="flex gap-4 items-center">
                <label className="inline-block min-w-[120px]">Array size</label>
                <div>
                  <input
                    className="w-60 inline-block p-2 bg-slate-200"
                    type="number"
                    step="1"
                    name="arraySize"
                    value={formData.arraySize}
                    onChange={this.handleInputChange}
                    min="1"
                    max="1000"
                  />
                </div>
              </div>
              <Button onClick={this.generateArray} text={"Generate"} />
              <div className="flex gap-4 item-center justify-start">
                <label className="min-w-[120px]">Method for searching</label>
                <div className="flex items-center jsu">
                  <select
                    className="p-2 bg-slate-200"
                    name="method"
                    value={formData.method}
                    onChange={this.handleInputChange}
                  >
                    <option value="linear search">linear search </option>
                    <option value="interpolation search">interpolation search</option>
                    <option value="fibonacci search">fibonacci search </option>
                    <option value="hash search">hash-function method search</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-4">
                <label className="min-w-[120px]">Enter searching value</label>
                <div>
                  <input
                    type="number"
                    className="w-60 inline-block p-2 bg-slate-200"
                    name="searchValue"
                    value={formData.searchValue}
                    onChange={this.handleInputChange}
                    min="0"
                    max="10000000000"
                  />
                </div>
              </div>
              <Button onClick={this.handleSearch} text={"Search"} />
            </form>
            <div className="mt-20 flex justify-center">
              {searchedIndex !== undefined ? (
                searchedIndex === -1 ? (
                  <span className="italic">Element does not exist in the array</span>
                ) : (
                  <div className="flex gap-2 items-center">
                    <div className="italic">
                      position <span className="font-bold">{searchedIndex}</span>
                    </div>
                    <div>---{">"}</div>
                    <Square element={array[searchedIndex]} />
                    <div>comparisons: {comparisonsCount}</div>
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
}

export default App;
