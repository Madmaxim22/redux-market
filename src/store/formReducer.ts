import { SET_FORM_FIELD, ADD_FEATURE, REMOVE_FEATURE, VALIDATE_FORM, CLEAR_FORM, SET_SUBMITTING } from './action'
import { setFormField, addFeature, removeFeature, validateForm, clearForm, setSubmitting } from './action'
import { validateProductForm, type ProductFormValues } from './validateProductForm'


type FormState = {
  name: string
  price: string
  originalPrice: string
  category: string
  brand: string
  rating: string
  reviewsCount: string
  available: boolean
  description: string
  features: string[]
  isSubmitting: boolean
  errors: Record<string, string>
}

const initialState: FormState = {
  name: '',
  price: '',
  originalPrice: '',
  category: '',
  brand: '',
  rating: '',
  reviewsCount: '',
  available: false,
  description: '',
  features: [],
  isSubmitting: false,
  errors: {},
}

type FormAction = ReturnType<typeof setFormField> 
  | ReturnType<typeof addFeature> 
  | ReturnType<typeof removeFeature> 
  | ReturnType<typeof validateForm> 
  | ReturnType<typeof clearForm> 
  | ReturnType<typeof setSubmitting>

export function formReducer(state = initialState, action: FormAction) {
  switch (action.type) {
    case SET_FORM_FIELD:
      return {
        ...state,
        [action.payload.field]: action.payload.value,
      }
    case ADD_FEATURE:
      return {
        ...state,
        features: [...state.features, action.payload],
      }
    case REMOVE_FEATURE:
      return {
        ...state,
        features: state.features.filter((_, index) => index !== action.payload),
      }
    case VALIDATE_FORM:
      const formValues: ProductFormValues = {
        name: state.name,
        price: Number(state.price) || 0,
        originalPrice: Number(state.originalPrice) || 0,
        brand: state.brand,
        rating: Number(state.rating) || 0,
        description: state.description,
      }

      return {
        ...state,
        errors: validateProductForm(formValues),
      }
    case CLEAR_FORM:
      return initialState
    case SET_SUBMITTING:
      return {
        ...state,
        isSubmitting: action.payload,
      }
    
    default:
      return state
  }
}