import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { registerUser } from "../../mocks/api";

export const signUp = createAsyncThunk(
    'signUp/register',
    async (registerData, { rejectWithValue }) => {
        try {
            const response = await registerUser(registerData);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
);

export const signUpSlice = createSlice({
    name: 'signUp',
    initialState: {
        user: null,
        loading: false,
        error: null,
        isRegistered: false,
    },
    reducers: {
        clearErrors: (state) => {
            state.error = null;
        },
        clearRegistered: (state) => {
            state.isRegistered = false;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(signUp.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(signUp.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.isRegistered = true;
            })
            .addCase(signUp.rejected, (state, action) => {
                state.loading = false;
                state.error = true;
            });
    },
});

export const { clearErrors, clearRegistered } = signUpSlice.actions;
export default signUpSlice.reducer;