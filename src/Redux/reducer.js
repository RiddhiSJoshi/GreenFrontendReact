// We can write more than one reducer so we use combineReducers
import { combineReducers } from "redux"
const initialAddState ={
    result : 0,
}

// Here we are adding duplicate state with actions payload value.
const addReducer = ( state = initialAddState, action) => {
    switch(action.type){ // this links action.js and reducer.js
        // 'ADD' this is type in action.js in switch case if this occurs correct then display it.
        case 'ADD':
            return{
                ...state,
                result: state.result + action.payload,
            }
        //  if case 'ADD' faces any issue then goes to default.
        default:
                return state
    }
}

const initialSubState = {
    result: 0,
}

const subReducer = (state = initialSubState, action) => {
    switch(action.type) {
        case 'SUB':
            return {
                ...state,
                result: state.result - action.payload,
            }
        default:
            return state
    }
}

const initialMulState = {
    result: 1,
}

const mulReducer = (state = initialMulState, action) => {
    switch(action.type) {
        case 'MUL':
            return {
                ...state,
                result: state.result * action.payload,
            }
        default:
            return state
    }
}

const initialDivState = {
    result: 1,
}

const divReducer = (state = initialDivState, action) => {
    switch(action.type) {
        case 'DIV':
            return {
                ...state,
                result: state.result / action.payload,
            }
        default:
            return state
    }
}

const initialModState = {
    result: 12,
}

const modReducer = (state = initialModState, action) => {
    switch(action.type) {
        case 'MOD':
            return {
                ...state,
                result: state.result % action.payload,
            }
        default:
            return state
    }
}

const initialPowState = {
    result: 2,
}

const powReducer = (state = initialPowState, action) => {
    switch(action.type) {
        case 'POW':
            return {
                ...state,
                result: state.result ** action.payload,
            }
        default:
            return state
    }
}

const rootReducer = combineReducers({
    add: addReducer,
    subtract: subReducer,
    multiply: mulReducer,
    division: divReducer,
    modulus: modReducer,
    power: powReducer,
});

export default rootReducer;