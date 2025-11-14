import type { FetchAllType } from "../types/types";
import { createSlice } from "@reduxjs/toolkit";
import { fetchResults } from "../thunks/getAllThunk";

const initialState: FetchAllType = {
  results: null,
  next: null,
  previous: null,
  count: 0,
  loading: false,
  error: null,
};

const allDataSlice = createSlice({
  name: "getAll",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchResults.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchResults.fulfilled, (state, action) => {
        const url = action.meta.arg.url;
        const offset = Number(new URL(url).searchParams.get("offset") || 0);

        if (offset === 0) {
          state.results = action.payload.results ?? [];
        } else {
          const prev = state.results ?? [];
          const next = action.payload.results ?? [];
          state.results = [...prev, ...next];
        }
        state.count = action.payload.count;
        state.next = action.payload.next;
        state.previous = action.payload.previous;
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchResults.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to fetch data";
      });
  },
});

export default allDataSlice.reducer;
