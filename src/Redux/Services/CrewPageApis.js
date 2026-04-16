import { createApi } from "@reduxjs/toolkit/query/react";
import { Query } from "../../FetchBaseQuery";

export const fetchCrewApi = createApi({
  reducerPath: "crew",
  baseQuery: Query,
  endpoints: (builder) => ({
    getCategories: builder.query({
      query: () => {
        return {
          url: "/crew/get-all?sortBy=createdAt%3Aasc&nearBy=true&limit=10",
          method: "GET",
        };
      },
    }),
    getRecommended: builder.query({
      query: () => {
        return {
          url: "/crew/get-all?sortBy=createdAt%3Adesc&limit=6&page=1",
          method: "GET",
        };
      },
    }),
    searchCrew: builder.query({
      query: ({ searchBy }) => {
        return {
          url: `/search/all?carvonixModules=2&searchBy=${searchBy}&sortBy=createdAt%3Adesc&limit=10&page=1`,
          method: "GET",
        };
      },
    }),
  }),
});

export const {
  useLazyGetCategoriesQuery,
  useLazyGetRecommendedQuery,
  useLazySearchCrewQuery,
} = fetchCrewApi;
