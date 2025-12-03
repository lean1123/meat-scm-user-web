import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Facility, CreateFacilityRequest } from "../../types";
import type { PayloadAction } from "@reduxjs/toolkit";
import {
  createFacility,
  getFacilities,
  getFacilityById,
} from "../../api/facilitiesApi";

interface FacilitiesState {
  items: Facility[];
  selected?: Facility | null;
  loading: boolean;
  error?: string | null;
}

const initialState: FacilitiesState = {
  items: [],
  selected: null,
  loading: false,
  error: null,
};

export const fetchFacilities = createAsyncThunk(
  "facilities/fetchAll",
  async () => {
    return await getFacilities();
  }
);

export const fetchFacilityById = createAsyncThunk(
  "facilities/fetchById",
  async (facilityID: string) => {
    return await getFacilityById(facilityID);
  }
);

export const addFacility = createAsyncThunk(
  "facilities/add",
  async (payload: CreateFacilityRequest) => {
    return await createFacility(payload);
  }
);

const facilitiesSlice = createSlice({
  name: "facilities",
  initialState,
  reducers: {
    clearSelected(state) {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFacilities.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchFacilities.fulfilled,
        (state, action: PayloadAction<Facility[]>) => {
          state.loading = false;
          state.items = action.payload;
        }
      )
      .addCase(fetchFacilities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch facilities";
      })
      .addCase(fetchFacilityById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchFacilityById.fulfilled,
        (state, action: PayloadAction<Facility>) => {
          state.loading = false;
          state.selected = action.payload;
        }
      )
      .addCase(fetchFacilityById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch facility";
      })
      .addCase(addFacility.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        addFacility.fulfilled,
        (state, action: PayloadAction<Facility>) => {
          state.loading = false;
          state.items.unshift(action.payload);
        }
      )
      .addCase(addFacility.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to add facility";
      });
  },
});

export const { clearSelected } = facilitiesSlice.actions;
export default facilitiesSlice.reducer;
