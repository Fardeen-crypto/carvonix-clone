import { createApi } from "@reduxjs/toolkit/query/react";
import { Query } from "../../FetchBaseQuery";

export const fetchProfileApi = createApi({
  reducerPath: "profile",
  baseQuery: Query,
  endpoints: (builder) => ({
    getProfile: builder.query({
      query: (_id) => {
        return {
          url: `/users/get-profile?userId=${_id}`,
          method: "GET",
        };
      },
    }),
    getVehicles: builder.query({
      query: ({ userId, page }) => {
        return {
          url: `/build?sortBy=createdAt:desc&limit=4&page=${page}&userId=${userId}`,
          method: "GET",
        };
      },
    }),
    getCrew: builder.query({
      query: ({ userId, page }) => {
        return {
          url: `/crew?sortBy=createdAt%3Adesc&limit=3&page=${page}&userId=${userId}`,
          method: "GET",
        };
      },
    }),
    getPosts: builder.query({
      query: ({ userId, page }) => {
        return {
          url: `/posts/get-all?sortBy=createdAt%3Adesc&limit=6&page=${page}&userId=${userId}`,
          method: "GET",
        };
      },
    }),
    getFollowers: builder.query({
      query: ({ userId, username }) => {
        return {
          url: `/users/followers/list?sortBy=createdAt%3Adesc&page=1&userId=${userId}`,
          method: "GET",
          params: {
            ...(username && { username }),
          },
        };
      },
    }),
    getFollowing: builder.query({
      query: ({ userId, username }) => {
        return {
          url: `/users/following/list?sortBy=createdAt%3Adesc&page=1&userId=${userId}`,
          method: "GET",
          params: {
            ...(username && { username }),
          },
        };
      },
    }),
    getFollowed: builder.query({
      query: ({ userId, name }) => {
        return {
          url: `/build/following/list?sortBy=createdAt%3Adesc&userId=${userId}&page=1&name=${name}`,
          method: "GET",
        };
      },
    }),
    followButton: builder.mutation({
      query: (userId) => {
        return {
          url: "/users/follow/user",
          method: "POST",
          body: { followToUserId: userId },
        };
      },
    }),
    unFollowButton: builder.mutation({
      query: (userId) => {
        return {
          url: `/users/remove-following/${userId}`,
          method: "DELETE",
        };
      },
    }),
  }),
});

export const {
  useGetProfileQuery,
  useLazyGetVehiclesQuery,
  useLazyGetCrewQuery,
  useLazyGetPostsQuery,
  useLazyGetFollowersQuery,
  useLazyGetFollowingQuery,
  useLazyGetFollowedQuery,
  useFollowButtonMutation,
  useUnFollowButtonMutation,
} = fetchProfileApi;
