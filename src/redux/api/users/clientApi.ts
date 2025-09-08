import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "@/redux/store";
import {
  Client,
  CreateClientData,
  UpdateClientData,
} from "@/redux/types/users/clientTypes";

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token;
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    headers.set("content-type", "application/json");
    return headers;
  },
});

export const clientApi = createApi({
  reducerPath: "clientApi",
  baseQuery,
  tagTypes: ["Client", "Clients"],
  endpoints: (builder) => ({
    getAllClients: builder.query<Client[], void>({
      query: () => "/clients",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Client" as const, id })),
              { type: "Clients", id: "LIST" },
            ]
          : [{ type: "Clients", id: "LIST" }],
    }),

    getClientById: builder.query<Client, string>({
      query: (id) => `/clients/${id}`,
      providesTags: (result, error, id) => [{ type: "Client", id }],
    }),

    createClient: builder.mutation<Client, CreateClientData>({
      query: (clientData) => ({
        url: "/clients",
        method: "POST",
        body: clientData,
      }),
      invalidatesTags: [{ type: "Clients", id: "LIST" }],
    }),

    updateClient: builder.mutation<
      Client,
      { id: string; clientData: UpdateClientData }
    >({
      query: ({ id, clientData }) => ({
        url: `/clients/${id}`,
        method: "PATCH",
        body: clientData,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Client", id },
        { type: "Clients", id: "LIST" },
      ],
    }),

    deleteClient: builder.mutation<void, string>({
      query: (id) => ({
        url: `/clients/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Client", id },
        { type: "Clients", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetAllClientsQuery,
  useGetClientByIdQuery,
  useCreateClientMutation,
  useUpdateClientMutation,
  useDeleteClientMutation,
  useLazyGetAllClientsQuery,
  useLazyGetClientByIdQuery,
} = clientApi;
