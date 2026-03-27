import { combineReducers, createStore } from 'redux'
import { productsReducer } from './productsReducer.ts'
import { uiReducer } from './uiReducer.ts'
import { formReducer } from './formReducer.ts'

const rootReducer = combineReducers({
  products: productsReducer,
  ui: uiReducer,
  form: formReducer,
})


export const store = createStore(rootReducer as never)
export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>