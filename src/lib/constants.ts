export const CONSTANTS = {
  API: {
    BASE_URL: 'https://fakestoreapi.com',
    TIMEOUT: 10000, // 10 seconds
  },
  DEFAULT_PRODUCT_IMAGE: 'https://via.placeholder.com/300x300/6c757d/ffffff?text=No+Image',
  CATEGORIES: {
    MENS_CLOTHING: "men's clothing",
    WOMENS_CLOTHING: "women's clothing",
    JEWELERY: 'jewelery',
    ELECTRONICS: 'electronics',
  },
  PAGINATION: {
    DEFAULT_LIMIT: 10,
    DEFAULT_PAGE: 1,
  },
} as const;