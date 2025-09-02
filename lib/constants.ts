export const API_ENDPOINTS = {
  USERS: 'https://jsonplaceholder.typicode.com/users',
} as const

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 5,
  MAX_PAGE_SIZE: 20,
} as const

export const SEARCH = {
  DEBOUNCE_DELAY: 300,
  MIN_SEARCH_LENGTH: 1,
} as const

export const ROUTES = {
  HOME: '/',
  USERS: '/users',
  USER_DETAILS: (id: string | number) => `/users/${id}`,
} as const

export const ANIMATIONS = {
  STAGGER_DELAY: 0.1,
  FADE_DURATION: 0.5,
  SLIDE_DURATION: 0.5,
  HOVER_SCALE: 1.05,
} as const
