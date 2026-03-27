import { addProduct, ADD_PRODUCT } from './action'
import { CATEGORIES, type Product } from './types'


type ProductsState = {
  items: Product[]
  categories: string[]
}

const initialState: ProductsState = {
  items: [
    {
      id: 'seed-1',
      name: 'iPhone 15 Pro 128GB',
      price: 99990,
      originalPrice: 119990,
      category: 'Смартфоны',
      brand: 'Apple',
      rating: 4.8,
      reviewsCount: 1247,
      available: true,
      imageUrl: 'https://avatars.mds.yandex.net/i?id=18d986137eb56f06e6abd933aeabc4258677efeb-4011426-images-thumbs&n=13',
      description: 'Флагманский смартфон с отличной камерой и быстрым процессором.',
      features: ['128GB', 'Titanium', '5G'],
      isNew: true,
      hasDiscount: true,
    },
    {
      id: 'seed-2',
      name: 'Sony WH-1000XM5',
      price: 28990,
      category: 'Наушники',
      brand: 'Sony',
      rating: 4.7,
      reviewsCount: 932,
      available: true,
      imageUrl: 'https://avatars.mds.yandex.net/i?id=44f4b7e6b80361ac49ae9e0423f9098ad3066bc7-8312178-images-thumbs&n=13',
      description: 'Беспроводные наушники с лучшим шумоподавлением.',
      features: ['Bluetooth 5.2', 'ANC'],
    },
    {
      id: 'seed-3',
      name: 'MacBook Air M3',
      price: 134990,
      originalPrice: 149990,
      category: 'Ноутбуки',
      brand: 'Apple',
      rating: 4.9,
      reviewsCount: 601,
      available: false,
      imageUrl: 'https://avatars.mds.yandex.net/i?id=7b0ebcf376044a9c8216f2b9cb77bc5dafbd9206-5888917-images-thumbs&n=13',
      description: 'Легкий и производительный ноутбук для работы и учебы.',
      features: ['13"', '16GB RAM', '512GB SSD'],
      hasDiscount: true,
    },
  ],
  categories: CATEGORIES,
}

type ProductsAction = ReturnType<typeof addProduct> 

export function productsReducer(state = initialState, action: ProductsAction) {
  switch (action.type) {
    case ADD_PRODUCT:
      return {
        ...state,
        items: [...state.items, action.payload],
      }
    default:
      return state
  }
}