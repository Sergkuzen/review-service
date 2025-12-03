export const API_ENDPOINTS = {
  me: '/me',
  reviews: '/reviews',
  reviewsByProductId: (id: string) => `/products/${id}/reviews`,
  reviewsByProductIds: `/reviews/by-products`,
  reviewRatingsByProductIds: '/reviews/ratings-list/by-product-ids',
  latestApprovedReviews: '/reviews/latest-approved',
  users: '/users',
  userById: (id: string) => `/users/${id}`,
  products: '/products',
  searchProducts: '/products/search',
  productById: (id: string) => `/products/${id}`,
  productsByIds: '/products/by-ids',
};