
import React, { useState } from "react";

function RandomNumber() {
    const [number, setNumber] = useState(null);

    const generateNumber = () => {
        const random = Math.floor(Math.random() * 100) + 1;

        setNumber(random);
    };

    return (
        <div className="card">
            <h2>Random Number Generator</h2>

            <h1>
                {number === null
                    ? "?"
                    : number}
            </h1>

            <button onClick={generateNumber}>
                Generate Random Number
            </button>

            {number === null && (
                <p className="message">
                    No number generated yet
                </p>
            )}
        </div>
    );
}

export default RandomNumber;
