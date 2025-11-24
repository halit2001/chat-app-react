import React, { createContext, useContext, useEffect, useState, useRef} from "react";
import { useSelector } from "react-redux";

const WebSocketContext = createContext(null);

export const WebSocketProvider = ({ children }) => {
    // Redux'taki token'ı alıyoruz
    const reduxToken = useSelector((state) => state.signIn.token);

    // Eğer Redux'ta yoksa localStorage'dan fallback olarak alıyoruz
    const token = reduxToken || localStorage.getItem("token");

    const [messages, setMessages] = useState([]);
    const wsRef = useRef(null);

    useEffect(() => {
        if (!token) return;

        // 🔗 WebSocket bağlantısını aç
        const socket = new WebSocket(`ws://localhost:8090/ws?token=${token}`)
        wsRef.current = socket;

        socket.onopen = () => {
            console.log("WebSocket connected");
        };

        socket.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                console.log("New message came", event.data);
                setMessages((prev) => [...prev, data]);
            } catch (err) {
                console.error("Message parse error:", err);
            }
        }

        socket.onerror = (err) => {
            console.log("WebSocket error:", err);
        }

        socket.onclose = () => {
            console.log("Websocket disconnected");
        }

        return () => socket.close();
    }, [token]);

    const sendMessage = (message) => {
        if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
            wsRef.current.send(JSON.stringify(message));
        } else {
            console.warn("Websocket connection is not open, message could not send");
        }
    };

    return (
        <WebSocketContext.Provider value={{ messages, sendMessage }}>
            {children}
        </WebSocketContext.Provider>
    );
}

export const useWebSocket = () => useContext(WebSocketContext);