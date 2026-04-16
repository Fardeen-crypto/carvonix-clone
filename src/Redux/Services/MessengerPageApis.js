import { createApi } from "@reduxjs/toolkit/query/react";
import { Query } from "../../FetchBaseQuery";

export const fetchMessengerApi = createApi({
  reducerPath: "messenger",
  baseQuery: Query,
  endpoints: (builder) => ({
    getChatHeads: builder.query({
      query: () => {
        return {
          url: `/users/follow/list`,
          method: "GET",
        };
      },
    }),
    getChats: builder.query({
      query: ({ username }) => {
        return {
          url: `/chat/user-room/list?page=1&sortBy=createdAt%3Adesc&limit=10`,
          method: "GET",
          params: {
            ...(username && { username }),
          },
        };
      },
    }),
    getNewChats: builder.query({
      query: ({ username, page }) => {
        return {
          url: `/users/all?sortBy=createdAt%3Adesc&page=${page}`,
          method: "GET",
          params: {
            ...(username && { username }),
          },
        };
      },
    }),
  }),
});

export const {
  useLazyGetChatHeadsQuery,
  useLazyGetChatsQuery,
  useLazyGetNewChatsQuery,
} = fetchMessengerApi;
