import { useState } from "react";

function StepCounter({ initialValue = 0, step = 1 }: { initialValue?: number; step?: number }) {
    const [count, setCount] = useState<number>(initialValue);
    const [history, setHistory] = useState<number[]>([]);
    const [operation, setOperation] = useState<number>(0);

    const increment = () => {
        setCount(prevCount => {
            const newVal = prevCount + step;
            setHistory(prevHistory => [newVal, ...prevHistory]);
            setOperation(prev => prev + 1);
            return newVal;
        });
    };

    const decrement = () => {
        setCount(prevCount => {
            const newVal = prevCount - step;
            setHistory(prevHistory => [newVal, ...prevHistory]);
            setOperation(prev => prev + 1);
            return newVal;
        });
    };

    const reset = () => {
        setCount(initialValue);
        setHistory([]);
        setOperation(0);
    };

    return (
        <div>
            <h2>{count}</h2>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>

            <div>Total operations: {operation}</div>
            <div>Last 5 values: {history.join(', ')}</div>
        </div>
    );
}

export default StepCounter;
