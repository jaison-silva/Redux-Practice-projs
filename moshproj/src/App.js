import React from "react";
import reactDOM from "react-dom/client"
import {Provider , useDispatch, useSelector} from 'react-redux'
import store from "./store";

const App = () => {
    const counter = useSelector((state)=>state.counter)
    const name = useSelector((state)=>state.name)

    const dispatch = useDispatch({type: "RESET"})
    const increment = () => dispatch({type: "INCREMENT"})
    const DECREMENT = () => dispatch({type: "DECREMENT"})
    const RESET = () => dispatch({type: "RESET"})

    return (
        <div>
            <h1>Hello, {name}</h1>
            {console.log("Hello world")}

            <h3>{counter}</h3>
            <button onClick={increment}>
            Increment
            </button>
            <button onClick={DECREMENT}>
            DECREMENT
            </button>
            <button onClick={RESET}>
            RESET
            </button>
        </div>
    )
}

const root = reactDOM.createRoot(document.getElementById('root'))
root.render(
    <Provider store={store}>
        <App/>
    </Provider>
)
