
import React, { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);
    function add() {
        setCount(count + 1)
    };

    function sub() {
        if (count > 0) {
            setCount(count - 1);
        }
    };

    function zero(){
        setCount(0)
    };

    return (
        <div className="card">
            <h2>Counter</h2>

            <h1>{count}</h1>

            <div className="buttons">
                <button onClick={add}>Increment</button>

                <button onClick={sub}>Decrement</button>

                <button onClick={zero}>Reset</button>
            </div>

            {count === 0 && (
                <p className="message">
                    Minimum limit reached
                </p>
            )}
        </div>
    );
}

export default Counter;
