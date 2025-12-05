import ReactDOM from 'react-dom/client'
import { useDispatch, useSelector } from "react-redux";
import { store } from "./store";
import { Provider } from 'react-redux';

const increment = () =>{
    return {
        type : "INCREMENT"
    }
}

const App = () =>{
    const counter = useSelector((store)=>store.increment.val)
    const dispatch = useDispatch()
    return(
        <div>
            <h1>Hello world</h1>
            {}
            {console.log("Hello world")}
            <h3>counter : {counter}</h3>
            <button onClick={()=>dispatch(increment())}>
           increment </button>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<Provider store={store}>
    <App/>
</Provider>)