import React from "react";

const App = () => {
  const change = () => {
    console.log("Hello")
  }
  return (
    <>
      <div className="main-box">
        <div onClick={change} className="box1">1</div>
        <div className="box2">2</div>
        <div className="box3">3</div>
      </div>
    </>
  );
};

export default App;
