import react, { useState } from "react";
import reactDOM from 'react-dom/client'
import store from "./redux";
import { remove } from "./redux";
import { thunkAdd } from "./redux";
import { useDispatch, useSelector } from "react-redux";
import { Provider } from "react-redux";

const App = () =>{
    // const [count, setCount] = useState(0)
    const dispatch = useDispatch()
    const counterVal = useSelector((state)=>state.countewer)

    return(
        <div>
            <h3>hellow world</h3>
            <h3>Counter : {counterVal}</h3>

            <button onClick={()=>dispatch(thunkAdd(5))}>add</button>
            <button onClick={()=>dispatch(remove(1))}>reduce</button>
        </div>
    )
}

const root = reactDOM.createRoot(document.getElementById('root'))
root.render(<Provider store={store}>
    <App/>
</Provider>)
