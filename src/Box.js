import React, { useState } from "react";

const Box = () => {
    const [count, setcount] = useState(0);

    const add = () => setcount((prev) => prev + 1);
    const subtract = () => setcount((prev) => prev - 1);

    return (
        <div className="mt-5 px-3 py-4">
            <h1 className="h1 display-1">Counter Component</h1>
            <h2 className="h1 display-1 mt-5 mb-3">{count}</h2>
            <div className="mt-2 ">
                <button className="btn btn-primary btn-sm mx-4 px-5 py-3" onClick={add}> Add</button>
                <button
                    className="btn btn-dark btn-sm mx-2 px-5 py-3 "
                    onClick={subtract}
                >
                    Remove
                </button>
            </div>
        </div>
    );
};

export default Box;