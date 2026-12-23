import React from "react";
import ReactDOM from "react-dom/client";
// import "./index.css";
// import App from "./components/App.js";
import StarsRating from "./components/Main/StarsRating";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    <StarsRating maxRate={5} />
    <StarsRating maxRate={10} />
    <StarsRating maxRate={5} />
  </React.StrictMode>,
);
