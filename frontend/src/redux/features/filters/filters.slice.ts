import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  IFilterStatus,
  TPriorityFilter,
  TSortMode,
  TStatusFilter,
} from "./filters.types";

const initialState: IFilterStatus = {
  query: "",
  status: "all",
  priority: "all",
  sort: "newest",
  page: 1,
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    changeQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
      state.page = 1;
    },
    changeStatusFilter(state, action: PayloadAction<TStatusFilter>) {
      state.status = action.payload;
      state.page = 1;
    },
    changePriorityFilter(state, action: PayloadAction<TPriorityFilter>) {
      state.priority = action.payload;
      state.page = 1;
    },
    changeSortMode(state, action: PayloadAction<TSortMode>) {
      state.sort = action.payload;
      state.page = 1;
    },
    pageChanged(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    clearFilter() {
      return initialState;
    },
  },
});

export const {
  changeQuery,
  changeStatusFilter,
  changePriorityFilter,
  changeSortMode,
  pageChanged,
  clearFilter,
} = filtersSlice.actions;

export default filtersSlice.reducer;
