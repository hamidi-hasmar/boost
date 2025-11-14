import { createAsyncThunk } from "@reduxjs/toolkit";
import type { FetchAllType } from "../types/types";

interface FetchParams {
  url: string;
}

export const fetchResults = createAsyncThunk<FetchAllType, FetchParams>(
  "data/getAll",
  async (params, { rejectWithValue, signal }) => {
    try {
      const response = await fetch(params.url, { signal });
      if (!response.ok) {
        if (response.status === 400) return rejectWithValue("Bad request");
        if (response.status === 404) return rejectWithValue("Data not found");
        if (response.status >= 500)
          return rejectWithValue("Server error, try again later");
        return rejectWithValue("Something went wrong while fetching data");
      }

      const data = await response.json();
      return data;
    } catch (error: any) {
      return rejectWithValue("Something went wrong.");
    }
  }
);
