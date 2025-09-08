import { RootState } from "@/redux/store";

export const selectClientsState = (state: RootState) => state.clients;
export const selectAllClients = (state: RootState) => state.clients.clients;
export const selectSelectedClient = (state: RootState) =>
  state.clients.selectedClient;
export const selectClientsLoading = (state: RootState) => state.clients.loading;
export const selectClientsError = (state: RootState) => state.clients.error;

export const selectClientById = (state: RootState, clientId: string) =>
  state.clients.clients.find(
    (client: { id: string }) => client.id === clientId
  );
