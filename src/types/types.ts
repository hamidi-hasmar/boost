export interface ListAll {
  data: DataById[];
}

export interface DataById {
  name: string;
  url: string;
}

export interface FetchAllType {
  results: DataById[] | null;
  next: string | null;
  previous: string | null;
  count: number;
  loading: boolean;
  error: string | null;
}

export interface DataDetails {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string | null;
    front_female: string | null;
    front_shiny: string | null;
    front_shiny_female: string | null;
    back_default: string | null;
    back_female: string | null;
    back_shiny: string | null;
    back_shiny_female: string | null;
    other?: {
      front_default: string | null;
      front_shiny: string | null;
    };
  };
  abilities: {
    ability: {
      name: string;
      url: string;
    };
    is_hidden: boolean;
    slot: number;
  }[];
  types: {
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }[];
  stats: {
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    };
  }[];
}

export interface FetchByIdType {
  data: DataDetails | null;
  loading: boolean;
  error: string | null;
}
