import { useState } from "react";
import "./App.css";
import StarPttern from "./components/Day1/StarPattern";
import ToastNotification from "./components/Day2/ToastNotification";
import OTPInput from "./components/Day3/OTPInput";
import Stepper from "./components/Day4";
import Post from "./components/Day5";
import Carousel from "./components/Day6";
import SearchBar from "./components/Day7";
import InfiniteScroll from "./Day8";

function App() {
  return (
    <>
      {/* <StarPttern count={10} /> */}
      {/* <ToastNotification /> */}
      {/* <OTPInput /> */}
      {/* <Stepper /> */}
      {/* <Post /> */}
      {/* <Carousel /> */}
      {/* <SearchBar /> */}
      <InfiniteScroll />
    </>
  );
}

export default App;
