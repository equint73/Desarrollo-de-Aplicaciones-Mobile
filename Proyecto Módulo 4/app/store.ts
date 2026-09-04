import { createStore } from "redux";

export const INCREMENT = "INCREMENT";

export interface AppState {
    counter: number;
}

const initialState: AppState = { counter: 0 };

export function reducer(state: AppState = initialState, action: any): AppState {
    switch (action.type) {
        case INCREMENT:
            return { ...state, counter: state.counter + 1 };
        default:
            return state;
    }
}

export const increment = () => ({ type: INCREMENT });
export const store = createStore(reducer);