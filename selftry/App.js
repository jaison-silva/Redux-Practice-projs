import React, { useState, useRef } from "react";
import { addPerson, removePerson } from "./Store";
import { useDispatch, useSelector } from "react-redux";

export const App = () =>{
    const dispatch = useDispatch()
    // const [val, setval] = useState('')
    const names = useSelector((state)=>state.person.join(','))
    let ref = useRef()
    return (
        <div>
            {console.log(names)}
            <h2>Hello world</h2>
            <input ref={ref}></input>
            <button onClick={()=>{
                dispatch(addPerson(ref.current.value))
                ref = ref.current.value = ''
            }}>add</button>
            <button onClick={()=>dispatch(removePerson())}>remove</button>
            <h3>
                The names are as follows : {names}
            </h3>
        </div>
    )
}