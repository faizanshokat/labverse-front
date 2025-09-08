export interface Client {
  id: string;
  name: string;
  contact_person: string;
  email: string;
  phone_number: string;
  address: string;
  created_at: Date;
  updated_at: Date;
}

export interface CreateClientData {
  name: string;
  contact_person: string;
  email: string;
  phone_number: string;
  address: string;
}

export interface UpdateClientData {
  name?: string;
  contact_person?: string;
  email?: string;
  phone_number?: string;
  address?: string;
}

export interface ClientsState {
  clients: Client[];
  selectedClient: Client | null;
  loading: boolean;
  error: string | null;
}

export interface ClientError {
  message: string;
  statusCode?: number;
}
