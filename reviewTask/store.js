import { configureStore } from "@reduxjs/toolkit"

const initial = {
    val : 0
}

export const counterReducer = (state = initial, action) =>{
    switch (action.type) {
        case "INCREMENT":
            return {
                ...state,
                val: state.val + 1
            };
        default:
            return state;
    }
};

export const store = configureStore({
   reducer :{
"increment" : counterReducer
   }
})
