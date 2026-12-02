import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
export const api = createApi({ reducerPath: 'api', baseQuery: fetchBaseQuery({ baseUrl: '/api', credentials: 'include' }), tagTypes: ['Products','Cart','Wishlist','Orders','Users','Me'], endpoints: (b) => ({
  products: b.query<any[], string>({ query: (q) => `/products${q ? `?q=${encodeURIComponent(q)}` : ''}`, providesTags: ['Products'] }),
  adminProducts: b.query<{products:any[];total:number;page:number;limit:number;pages:number},{page:number;limit:number;q?:string}>({ query: ({page,limit,q}) => { const p=new URLSearchParams({page:String(page),limit:String(limit),...(q?{q}:{})}); return `/products?${p.toString()}`; }, providesTags: ['Products'] }),
  addProduct: b.mutation<any, any>({ query: (body) => ({ url: '/products', method: 'POST', body }), invalidatesTags: ['Products'] }),
  editProduct: b.mutation<any, {id:string; body:any}>({ query: ({id,body}) => ({ url: `/products/${id}`, method: 'PATCH', body }), invalidatesTags: ['Products'] }),
  deleteProduct: b.mutation<any, string>({ query: (id) => ({ url: `/products/${id}`, method: 'DELETE' }), invalidatesTags: ['Products'] }),
  auth: b.mutation<any, {url:string; body:any}>({ query: ({url,body}) => ({ url: `/auth/${url}`, method: 'POST', body }), invalidatesTags: ['Me'] }),
  me: b.query<any, void>({ query: () => '/auth/me', providesTags: ['Me'] }),
  cart: b.query<any, void>({ query: () => '/cart', providesTags: ['Cart'] }),
  addCart: b.mutation<any, {productId:string; quantity?:number}>({ query: (body) => ({ url: '/cart', method: 'POST', body }), invalidatesTags: ['Cart'] }),
  updateCart: b.mutation<any, {productId:string; quantity:number}>({ query: (body) => ({ url: '/cart', method: 'PATCH', body }), invalidatesTags: ['Cart'] }),
  removeCart: b.mutation<any, string>({ query: (productId) => ({ url: '/cart', method: 'DELETE', body: { productId } }), invalidatesTags: ['Cart'] }),
  wishlist: b.query<any, void>({ query: () => '/wishlist', providesTags: ['Wishlist'] }),
  addWishlist: b.mutation<any, string>({ query: (productId) => ({ url: '/wishlist', method: 'POST', body: { productId } }), invalidatesTags: ['Wishlist'] }),
  removeWishlist: b.mutation<any, string>({ query: (productId) => ({ url: '/wishlist', method: 'DELETE', body: { productId } }), invalidatesTags: ['Wishlist'] }),
  orders: b.query<any[], void>({ query: () => '/orders', providesTags: ['Orders'] }),
  updateOrder: b.mutation<any,{orderId:string;status:string}>({ query: (body) => ({ url: '/orders', method: 'PATCH', body }), invalidatesTags: ['Orders'] }),
  users: b.query<any[], void>({ query: () => '/admin/users', providesTags: ['Users'] }),
  setRole: b.mutation<any,{userId:string;role:string}>({ query: (body) => ({ url: '/admin/users', method: 'PATCH', body }), invalidatesTags: ['Users'] })
}) });
export const { useProductsQuery, useAdminProductsQuery, useAddProductMutation, useEditProductMutation, useDeleteProductMutation, useAuthMutation, useMeQuery, useCartQuery, useAddCartMutation, useUpdateCartMutation, useRemoveCartMutation, useWishlistQuery, useAddWishlistMutation, useRemoveWishlistMutation, useOrdersQuery, useUpdateOrderMutation, useUsersQuery, useSetRoleMutation } = api;
