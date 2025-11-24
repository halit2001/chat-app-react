import { configureStore } from '@reduxjs/toolkit';
import serverReducer from '../features/servers/serverSlice';
import channelReducer from '../features/channels/channelSlice'
import signUpReducer from '../features/auth/signupSlice';
import signInReducer from '../features/auth/signinSlice';

const store = configureStore({
  reducer: {
    servers: serverReducer,
    channels: channelReducer,
    signUp: signUpReducer,
    signIn: signInReducer,
  },
});

export default store;