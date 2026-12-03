import { combineReducers } from "@reduxjs/toolkit";
import { filtersReducer } from "@/redux/features/filters";
import { baseApi } from "./baseApi";

export const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  filters: filtersReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
