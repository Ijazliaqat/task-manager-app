import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const usersApi = createApi({
  reducerPath: 'usersApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com' }),
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: ({ limit = 10, skip = 0, search = '', sortBy = 'firstName', order = 'asc' }) => {
        if (search) {
          return `/users/search?q=${search}&limit=${limit}&skip=${skip}`;
        }
        return `/users?limit=${limit}&skip=${skip}&sortBy=${sortBy}&order=${order}`;
      },
    }),
    getUserById: builder.query({
      query: (id) => `/users/${id}`,
    }),
  }),
});

export const { useGetUsersQuery, useGetUserByIdQuery } = usersApi;
