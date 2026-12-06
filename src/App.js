
import React from "react";
import Counter from "./components/Counter.js";
import RandomNumber from "./components/Random.js";
import "./App.css";

function App() {
    return (
        <div className="container">

            <h1 className="heading">
                React Mini Projects
            </h1>

            <div className="features">
                <Counter />

                <RandomNumber />
            </div>

        </div>
    );
}

export default App;
