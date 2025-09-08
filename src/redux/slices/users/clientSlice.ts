import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ClientsState, Client } from "@/redux/types/users/clientTypes";
import { clientApi } from "@/redux/api/users/clientApi";

const initialState: ClientsState = {
  clients: [],
  selectedClient: null,
  loading: false,
  error: null,
};

const clientSlice = createSlice({
  name: "clients",
  initialState,
  reducers: {
    clearClientError: (state) => {
      state.error = null;
    },
    setSelectedClient: (state, action: PayloadAction<Client | null>) => {
      state.selectedClient = action.payload;
    },
    clearClients: (state) => {
      state.clients = [];
      state.selectedClient = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(clientApi.endpoints.getAllClients.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        clientApi.endpoints.getAllClients.matchFulfilled,
        (state, action) => {
          state.loading = false;
          state.clients = action.payload;
        }
      )
      .addMatcher(
        clientApi.endpoints.getAllClients.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to fetch clients";
        }
      );

    builder
      .addMatcher(clientApi.endpoints.getClientById.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        clientApi.endpoints.getClientById.matchFulfilled,
        (state, action) => {
          state.loading = false;
          state.selectedClient = action.payload;
        }
      )
      .addMatcher(
        clientApi.endpoints.getClientById.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to fetch client";
        }
      );

    builder
      .addMatcher(clientApi.endpoints.createClient.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(clientApi.endpoints.createClient.matchFulfilled, (state) => {
        state.loading = false;
      })
      .addMatcher(
        clientApi.endpoints.createClient.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to create client";
        }
      );

    builder
      .addMatcher(clientApi.endpoints.updateClient.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        clientApi.endpoints.updateClient.matchFulfilled,
        (state, action) => {
          state.loading = false;
          if (state.selectedClient?.id === action.payload.id) {
            state.selectedClient = action.payload;
          }
        }
      )
      .addMatcher(
        clientApi.endpoints.updateClient.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to update client";
        }
      );

    builder
      .addMatcher(clientApi.endpoints.deleteClient.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        clientApi.endpoints.deleteClient.matchFulfilled,
        (state, action) => {
          state.loading = false;
          if (state.selectedClient?.id === action.meta.arg.originalArgs) {
            state.selectedClient = null;
          }
        }
      )
      .addMatcher(
        clientApi.endpoints.deleteClient.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to delete client";
        }
      );
  },
});

export const { clearClientError, setSelectedClient, clearClients } =
  clientSlice.actions;
export default clientSlice.reducer;
