import { createApi } from "@reduxjs/toolkit/query/react";
import { Query } from "../../FetchBaseQuery";

export const fetchChatApi = createApi({
  reducerPath: "chat",
  baseQuery: Query,
  endpoints: (builder) => ({
    getMessages: builder.query({
      query: ({ myId, receiverId }) => {
        return {
          url: `/chat/${myId}_${receiverId}?sortBy=createdAt%3Adesc&limit=10&page=1`,
          method: "GET",
        };
      },
    }),
  }),
});

export const { useLazyGetMessagesQuery } = fetchChatApi;
