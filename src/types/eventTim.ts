export interface EventTim {
  id?: number | null;
  id_event_acara?: number | null;
  id_user?: number | null;
  nama_user?: string | null;
  peran?: string | null;
}

export interface EventTimFilter {
  page?: number | null;
  perPage?: number | null;
  id_event_acara?: number | null;
  id_user?: number | null;
  peran?: string | null;
  sort?: string | null;
}

