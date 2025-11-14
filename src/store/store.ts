import { configureStore } from "@reduxjs/toolkit";
import { getAllReducer } from "../slices";

export const store = configureStore({
  reducer: {
    getAll: getAllReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
