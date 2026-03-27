import {
  SHOW_NOTIFICATION,
  CLEAR_NOTIFICATION,
  SET_SORT,
  SET_FILTERS,
  SET_SEARCH_QUERY,
  TOGGLE_FAVORITE,
  SET_SHOW_ONLY_FAVORITES,
} from './action'
import { showNotification, clearNotification } from './action'
import { setSort } from './action'
import { setFilters } from './action'
import { setSearchQuery } from './action'
import { toggleFavorite, setShowOnlyFavorites } from './action'

type UiState = {
  sortBy: 'name' | 'price' | 'rating'
  sortOrder: 'asc' | 'desc'
  selectedCategory: string
  selectedBrand: string
  searchQuery: string
  notification: string | null
  favoriteProductIds: string[]
  showOnlyFavorites: boolean
}

const initialState: UiState = {
  sortBy: 'name',
  sortOrder: 'asc',
  selectedCategory: 'all',
  selectedBrand: 'all',
  searchQuery: '',
  notification: null,
  favoriteProductIds: [],
  showOnlyFavorites: false,
}

type UiAction =
  | ReturnType<typeof showNotification>
  | ReturnType<typeof clearNotification>
  | ReturnType<typeof setSort>
  | ReturnType<typeof setFilters>
  | ReturnType<typeof setSearchQuery>
  | ReturnType<typeof toggleFavorite>
  | ReturnType<typeof setShowOnlyFavorites>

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
    case TOGGLE_FAVORITE: {
      const alreadyFavorite = state.favoriteProductIds.includes(action.payload)
      return {
        ...state,
        favoriteProductIds: alreadyFavorite
          ? state.favoriteProductIds.filter((id) => id !== action.payload)
          : [...state.favoriteProductIds, action.payload],
      }
    }
    case SET_SHOW_ONLY_FAVORITES:
      return {
        ...state,
        showOnlyFavorites: action.payload,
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