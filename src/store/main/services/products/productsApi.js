import { baseApi } from "../../../api/baseApi";

const productApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProducts: build.query({
      query: () => ({
        url: `products`,
      }),
      providesTags: ["products"],
    }),
  }),
});

export const {
 useGetProductsQuery
} = productApi;