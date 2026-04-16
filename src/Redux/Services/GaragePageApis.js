import { createApi } from "@reduxjs/toolkit/query/react";
import { Query } from "../../FetchBaseQuery";

export const fetchGarageApi = createApi({
  reducerPath: "garage",
  baseQuery: Query,
  endpoints: (builder) => ({
    getGaragePosts: builder.query({
      query: () => {
        return {
          url: `/build/get/all/public?limit=10&page=1`,
          method: "GET",
        };
      },
    }),
    getGaragePosts2: builder.query({
      query: () => {
        return {
          url: `build/get/all/public?limit=10&page=2`,
          method: "GET",
        };
      },
    }),
    getLeaderBoard: builder.query({
      query: () => {
        return {
          url: `/users/all/xp-point?limit=20&page=1`,
          method: "GET",
        };
      },
    }),
    getEvents: builder.query({
      query: () => {
        return {
          url: `/crew/business-event/all?limit=10&page=1`,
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
  useLazyGetGaragePostsQuery,
  useLazyGetGaragePosts2Query,
  useLazyGetLeaderBoardQuery,
  useLazyGetEventsQuery,
  useFollowButtonMutation,
  useUnFollowButtonMutation,
} = fetchGarageApi;
