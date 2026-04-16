import { createApi } from "@reduxjs/toolkit/query/react";
import { Query } from "../../FetchBaseQuery";

export const fetchNavBarApi = createApi({
  reducerPath: "navbar",
  baseQuery: Query,
  endpoints: (builder) => ({
    getLogOut: builder.mutation({
      query: (token) => {
        return {
          url: "/auth/logout",
          method: "POST",
          body: { refreshToken: token },
        };
      },
    }),
  }),
});

export const { useGetLogOutMutation } = fetchNavBarApi;
