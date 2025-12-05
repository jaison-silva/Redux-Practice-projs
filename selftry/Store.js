import { configureStore, createSlice } from "@reduxjs/toolkit";
import { nanoid } from "@reduxjs/toolkit";

const initialState = []

const slice = createSlice({
    name : "createPerson",
    initialState,
    reducers : {
        addPerson : (state, action) =>{
            action.payload.id = nanoid()
            state.push(action.payload)
        },
        removePerson : (state, action) =>{
            console.log("removed")
            state.pop()
            }
        }
})

export const {addPerson, removePerson} = slice.actions

export default configureStore({
    reducer : {
        person : slice.reducer
    }
})