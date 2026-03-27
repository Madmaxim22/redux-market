import type { Product, RootState } from './types'
import { nanoid } from 'nanoid'

export const ADD_PRODUCT = 'ADD_PRODUCT' as const
export const SET_SORT = 'SET_SORT' as const
export const SET_FILTERS = 'SET_FILTERS' as const
export const SET_SEARCH_QUERY = 'SET_SEARCH_QUERY' as const
export const TOGGLE_FAVORITE = 'TOGGLE_FAVORITE' as const
export const SET_SHOW_ONLY_FAVORITES = 'SET_SHOW_ONLY_FAVORITES' as const
export type SortBy = 'name' | 'price' | 'rating'
export type SortOrder = 'asc' | 'desc'

export const SET_FORM_FIELD = 'SET_FORM_FIELD' as const
export const ADD_FEATURE = 'ADD_FEATURE' as const
export const REMOVE_FEATURE = 'REMOVE_FEATURE' as const
export const VALIDATE_FORM = 'VALIDATE_FORM' as const
export const CLEAR_FORM = 'CLEAR_FORM' as const
export const SET_SUBMITTING = 'SET_SUBMITTING' as const

export const SHOW_NOTIFICATION = 'SHOW_NOTIFICATION' as const
export const CLEAR_NOTIFICATION = 'CLEAR_NOTIFICATION' as const

type NewProductPayload = Omit<Product, 'id'>

export const addProduct = (product: NewProductPayload) => ({
  type: ADD_PRODUCT,
  payload: {
    ...product,
    id: nanoid(),
  },
})

export const setSort = (sortBy: SortBy, sortOrder: SortOrder) => ({
  type: SET_SORT,
  payload: { sortBy, sortOrder },
})

export const setFilters = (category: string, brand: string) => ({
  type: SET_FILTERS,
  payload: { category, brand },
})

export const setSearchQuery = (query: string) => ({
  type: SET_SEARCH_QUERY,
  payload: query,
})

export const toggleFavorite = (productId: string) => ({
  type: TOGGLE_FAVORITE,
  payload: productId,
})

export const setShowOnlyFavorites = (value: boolean) => ({
  type: SET_SHOW_ONLY_FAVORITES,
  payload: value,
})

type FormField = keyof RootState['form']

export const setFormField = <K extends FormField>(field: K, value: RootState['form'][K]) => ({
  type: SET_FORM_FIELD,
  payload: { field, value },
})

export const addFeature = (feature: string) => ({
  type: ADD_FEATURE,
  payload: feature,
})

export const removeFeature = (index: number) => ({
  type: REMOVE_FEATURE,
  payload: index,
})

export const validateForm = () => ({
  type: VALIDATE_FORM,
})

export const clearForm = () => ({
  type: CLEAR_FORM,
})

export const setSubmitting = (isSubmitting: boolean) => ({
  type: SET_SUBMITTING,
  payload: isSubmitting,
})


export const showNotification = (message: string) => ({
  type: SHOW_NOTIFICATION,
  payload: message,
})

export const clearNotification = () => ({
  type: CLEAR_NOTIFICATION,
})