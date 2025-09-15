export interface EventTimErrorsMessage {
  id_event_acara?: string;
  id_user?: string;
  peran?: string;
}

export interface EventTimError {
  message?: string | null;
  errors?: {
    id_event_acara?: string[] | null;
    id_user?: string[] | null;
    peran?: string[] | null;
  };
}

