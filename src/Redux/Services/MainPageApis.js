import { createApi } from "@reduxjs/toolkit/query/react";
import { Query } from "../../FetchBaseQuery";

export const fetchMainApi = createApi({
  reducerPath: "main",
  baseQuery: Query,
  endpoints: (builder) => ({
    getGearsEssentials: builder.query({
      query: () => {
        return {
          url: "/users/shopify/categories",
          method: "GET",
        };
      },
    }),
    getFeaturedProducts: builder.query({
      query: () => {
        return {
          url: "/users/shopify/featured/products/public?limit=20",
          method: "GET",
        };
      },
    }),
    getCommunities: builder.query({
      query: () => {
        return {
          url: "/crew/get-all/apis/crew-event",
          method: "GET",
        };
      },
    }),
  }),
});

export const {
  useLazyGetGearsEssentialsQuery,
  useLazyGetFeaturedProductsQuery,
  useLazyGetCommunitiesQuery,
} = fetchMainApi;
