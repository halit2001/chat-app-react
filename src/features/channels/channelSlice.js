import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getChannelsByServerId, createChannelApi } from '../../mocks/api';

export const fetchChannels = createAsyncThunk(
    'channels/fetchChannels',
    async (data, { rejectWithValue }) => {
        const { token, serverId } = data;
        try {
            const response = await getChannelsByServerId(token, serverId);
            console.log("Entire API response:", response);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response.data.message);
        }
    }
)

export const createChannel = createAsyncThunk(
    'channnels/createChannel',
    async (data, { rejectWithValue, getState }) => {
        const { channelData, serverId } = data;
        try {
            const token = getState().signIn.token;
            const response = await createChannelApi(channelData, serverId, token);
            console.log("Entire api response:", response);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response.data.message);
        }
    }
)

export const channelSlice = createSlice({
    name: 'channels',
    initialState: {
        channels: [],
        selectedChannel: null,
        loading: false,
        error: null,
    },
    reducers: {
        setSelectedChannel: (state, action) => {
            state.selectedChannel = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchChannels.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchChannels.fulfilled, (state, action) => {
                state.loading = false;
                state.channels = action.payload;
                state.error = null;
            })
            .addCase(fetchChannels.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.channels = [];
            })
            .addCase(createChannel.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createChannel.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.channels.push(action.payload);
            })
            .addCase(createChannel.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
    },
});

export const { setSelectedChannel } = channelSlice.actions;
export default channelSlice.reducer;