import { SHOW_NOTIFICATION, CLEAR_NOTIFICATION, SET_SORT, SET_FILTERS, SET_SEARCH_QUERY } from './action'
import { showNotification, clearNotification } from './action'
import { setSort } from './action'
import { setFilters } from './action'
import { setSearchQuery } from './action'

type UiState = {
  sortBy: 'name' | 'price' | 'rating'
  sortOrder: 'asc' | 'desc'
  selectedCategory: string
  selectedBrand: string
  searchQuery: string
  notification: string | null
}

const initialState: UiState = {
  sortBy: 'name',
  sortOrder: 'asc',
  selectedCategory: 'all',
  selectedBrand: 'all',
  searchQuery: '',
  notification: null,
}

type UiAction =
  | ReturnType<typeof showNotification>
  | ReturnType<typeof clearNotification>
  | ReturnType<typeof setSort>
  | ReturnType<typeof setFilters>
  | ReturnType<typeof setSearchQuery>

export function uiReducer(state = initialState, action: UiAction) {
  switch (action.type) {
    case SET_SORT:
      return {
        ...state,
        sortBy: action.payload.sortBy,
        sortOrder: action.payload.sortOrder,
      }
    case SET_FILTERS:
      return {
        ...state,
        selectedCategory: action.payload.category,
        selectedBrand: action.payload.brand,
      }
    case SET_SEARCH_QUERY:
      return {
        ...state,
        searchQuery: action.payload,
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