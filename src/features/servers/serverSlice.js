import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getAllUserServers } from '../../mocks/api';

export const fetchUserServers = createAsyncThunk(
  'servers/fetchUserServers', async (token, { rejectWithValue }) => {
    try {
      const response = await getAllUserServers(token);
      console.log("API response from getAllUserServers:", response);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
)

export const serverSlice = createSlice({
  name: 'servers',
  initialState: {
    list: [],
    selectedServer: null,
    loading: false,
    error: null,
    initialized: false
  },
  reducers: {
    selectServer: (state, action) => {
      state.selectedServer = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserServers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserServers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.servers;
        state.initialized = true;
      })
      .addCase(fetchUserServers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch servers';
        state.initialized = true;
      })
  }
});

export const { selectServer } = serverSlice.actions;

export default serverSlice.reducer;