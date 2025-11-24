import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {loginUser} from '../../mocks/api.js';

export const signIn = createAsyncThunk(
    'signIn', async (loginData, { rejectWithValue }) => {
        try {
            const response = await loginUser(loginData);
            console.log('loginUser response:', response);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data);
        }
    }
)

export const signInSlice = createSlice({
    name: 'signIn',
    initialState: {
        loading: false,
        token: localStorage.getItem("token") || null,
        error: null
    },
    reducers:{
        logout: (state) => {
            state.token = null;
            state.error = null;
            state.loading = false;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(signIn.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(signIn.fulfilled, (state, action) => {
                state.loading = false;
                state.token = action.payload.token;
            })
            .addCase(signIn.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.error || "Unknown error";
            });
    }
})

export const { logout } = signInSlice.actions;
export default signInSlice.reducer;