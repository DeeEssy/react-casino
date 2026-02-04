import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { BASE_URL } from "../../../app/config/network";
import type { IUser } from "../model/user";

interface IRequestGetUser {
    userId: number;
}

type IResponseGetUser = IUser;

export const userApi = createApi({
    reducerPath: 'userApi',
    baseQuery: fetchBaseQuery({ baseUrl: BASE_URL}),
    endpoints: (builder) => ({
        getUser: builder.query<IResponseGetUser, IRequestGetUser>({
            query: ({userId}) => `user/${userId}`
        })
    })
})

export const { useGetUserQuery } = userApi