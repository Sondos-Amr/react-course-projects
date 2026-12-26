import React, { useState } from "react";
import ReactDOM from "react-dom/client";
// import "./index.css";
// import App from "./components/App.js";
import StarsRating from "./components/Main/StarsRating";

function Test() {
  const [movieRating, setMovieRating] = useState(0);
  return (
    <div>
      <StarsRating color="blue" maxRate={20} onSetRating={setMovieRating} />
      <p>This movie eas rated {movieRating} stars</p>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    <StarsRating maxRate={5} color="#3e4281" size={50} defaultRating={3} />
    <StarsRating
      maxRate={10}
      defaultRating={3}
      messages={["Terrible", "Bad", "Okay", "Good", "Amazing"]}
    />
    <Test />
  </React.StrictMode>,
);
