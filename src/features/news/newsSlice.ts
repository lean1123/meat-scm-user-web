import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../api/apiClient";
import type { NewsArticle } from "../../types";

interface NewsState {
  articles: NewsArticle[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error?: string | null;
}

const initialState: NewsState = {
  articles: [],
  status: "idle",
  error: null,
};

export const fetchLatestNews = createAsyncThunk(
  "news/fetchLatestNews",
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<NewsArticle[]>("/news");
      return response.data;
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      return rejectWithValue(
        error.response?.data?.message || "Fetch news failed"
      );
    }
  }
);

const newsSlice = createSlice({
  name: "news",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLatestNews.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchLatestNews.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.articles = action.payload;
      })
      .addCase(fetchLatestNews.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export default newsSlice.reducer;
