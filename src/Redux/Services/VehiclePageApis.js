import { createApi } from "@reduxjs/toolkit/query/react";
import { Query } from "../../FetchBaseQuery";

export const fetchVehicleApi = createApi({
  reducerPath: "vehicle",
  baseQuery: Query,
  endpoints: (builder) => ({
    getBuild: builder.query({
      query: (_id) => {
        return {
          url: `/build/${_id}`,
          method: "GET",
        };
      },
    }),
    getBuildFollowCount: builder.query({
      query: (_id) => {
        return {
          url: `/build/follow/count/${_id}`,
          method: "GET",
        };
      },
    }),
    getBuildPosts: builder.query({
      query: (_id) => {
        return {
          url: `/posts/get/by-parent?parentType=1&buildId=${_id}&sortBy=createdAt%3Adesc&limit=6&page=1`,
          method: "GET",
        };
      },
    }),
    getBuildDetails: builder.query({
      query: (_id) => {
        return {
          url: `/posts/category/list?buildId=${_id}`,
          method: "GET",
        };
      },
    }),
    followBuild: builder.mutation({
      query: (userId) => {
        return {
          url: `/build/follow`,
          method: "POST",
          body: { buildId: userId },
        };
      },
    }),
    unFollowBuild: builder.mutation({
      query: (userId) => {
        return {
          url: `/build/unfollow/${userId}`,
          method: "DELETE",
        };
      },
    }),
    getCategoryDetails: builder.query({
      query: ({ _id, categoryId }) => {
        return {
          url: `/posts/category/component/list/${_id}/${categoryId}?sortBy=createdAt%3Adesc&limit=10&page=1`,
          method: "GET",
        };
      },
    }),
  }),
});

export const {
  useGetBuildQuery,
  useLazyGetBuildQuery,
  useGetBuildFollowCountQuery,
  useGetBuildPostsQuery,
  useGetBuildDetailsQuery,
  useFollowBuildMutation,
  useUnFollowBuildMutation,
  useLazyGetCategoryDetailsQuery,
} = fetchVehicleApi;
