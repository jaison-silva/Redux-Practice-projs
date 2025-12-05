import {configureStore, createSlice} from '@reduxjs/toolkit'

let number = 0
const initialState = number

const counterSlice = createSlice({
    name : "counteewwwr",
    initialState,
    reducers : {
        add : (state, action) =>{
            return state = state+action.payload
        },
        remove : (state, action) =>{
            return state = state-action.payload

        }
    }
})

 const counterSliceReducer = counterSlice.reducer
export const {add, remove} = counterSlice.actions

const store = configureStore({
    reducer : counterSliceReducer
})

export default store

export const thunkAdd = (value) => (dispatch) =>{
    setTimeout(() => {
        dispatch(add(value))
    }, 4000);
}