import { SHOW_NOTIFICATION, CLEAR_NOTIFICATION, SET_SORT } from './action'
import { showNotification, clearNotification } from './action'
import { setSort } from './action'

type UiState = {
  sortBy: 'name' | 'price' | 'rating'
  sortOrder: 'asc' | 'desc'
  notification: string | null
}

const initialState: UiState = {
  sortBy: 'name',
  sortOrder: 'asc',
  notification: null,
}

type UiAction = ReturnType<typeof showNotification> | ReturnType<typeof clearNotification> | ReturnType<typeof setSort>

export function uiReducer(state = initialState, action: UiAction) {
  switch (action.type) {
    case SET_SORT:
      return {
        ...state,
        sortBy: action.payload.sortBy,
        sortOrder: action.payload.sortOrder,
      }
    case SHOW_NOTIFICATION:
      return {
        ...state,
        notification: action.payload,
      }
    case CLEAR_NOTIFICATION:
      return {
        ...state,
        notification: null,
      }
    default:
      return state
  }
}