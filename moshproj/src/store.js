import {createStore} from 'redux'

const initialState = {
    name : "jaison", 
    
    counter : 0
}

const counterReducer = (state = initialState, action) => {
    switch(action.type){
        case 'INCREMENT':
            return { ...state, counter: state.counter + 1 };
          case 'DECREMENT':
            return { ...state, counter: state.counter - 1 };
          case 'RESET':
            return { ...state, counter: 0, name : "reset" };
            default:
                return state;
    }
}

const store = createStore(counterReducer)

export default store