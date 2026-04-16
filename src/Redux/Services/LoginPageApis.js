import { createApi } from "@reduxjs/toolkit/query/react";
import { Query } from "../../FetchBaseQuery";

export const fetchLoginApi = createApi({
  reducerPath: "login",
  baseQuery: Query,
  endpoints: (builder) => ({
    postLoginData: builder.mutation({
      query: (values) => {
        return {
          url: `/auth/login`,
          method: "POST",
          body: { email: values?.email, password: values?.password },
        };
      },
    }),
  }),
});

export const { usePostLoginDataMutation } = fetchLoginApi;
