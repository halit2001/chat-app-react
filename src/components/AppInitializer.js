// components/AppInitializer.js
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserServers } from "../features/servers/serverSlice";

export default function AppInitializer() {
  const dispatch = useDispatch();
  const token = useSelector(state => state.signIn.token);

  const serversInitialized = useSelector(
    (state) => state.servers.initialized
  );

  useEffect(() => {
    if (token && !serversInitialized) {
      dispatch(fetchUserServers(token));
    }
  }, [token, serversInitialized, dispatch]);

  return null; // UI bileşeni değil, sadece bir başlangıç etkisi
}
