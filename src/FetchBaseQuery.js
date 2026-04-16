import { fetchBaseQuery } from "@reduxjs/toolkit/query";

export const Query = fetchBaseQuery({
  baseUrl: "https://api-beta.carvonix.com/v1",
  prepareHeaders: (headers, { endpoint, getState }) => {
    const token = getState().auth.token;
    if (endpoint === "logout") {
      return headers;
    } else if (token) {
      headers.set("Authorization", `Bearer ${token.accessToken}`);
    }
    return headers;
  },
});
