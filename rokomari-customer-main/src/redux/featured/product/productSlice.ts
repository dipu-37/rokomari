import { baseApi } from "@/redux/api/baseApi";
import { Product, ProductResponse } from "@/types/product";

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<
      Product[],
      { searchTerm?: string; category?: string } | void
    >({
      query: ({ searchTerm, category } = {}) => {
        let queryStr = "";
        if (searchTerm)
          queryStr += `searchTerm=${encodeURIComponent(searchTerm)}&`;
        if (category) queryStr += `category=${encodeURIComponent(category)}`;
        return `/product?${queryStr}`;
      },
      transformResponse: (response: { data: ProductResponse[] }) =>
        response.data.map((p) => ({
          _id: p._id,
          featuredImg: p.featuredImg,
          description: p.description,
          productInfo: p.productInfo,
          inStock: p.productInfo.quantity > 0,
        })),
      providesTags: ["Customer"],
    }),
    getProductById: builder.query<Product, string>({
      query: (id) => `/product/${id}`,
      transformResponse: (response: { data: Product }) => response.data,
      providesTags: ["Customer"],
    }),
  }),
});

export const { useGetProductsQuery, useGetProductByIdQuery } = productApi;

