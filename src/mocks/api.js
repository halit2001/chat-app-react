import axios from 'axios';

const API_BASE_URL = "http://localhost:8080";

export const registerUser = async (registerRequest) => {
    return await axios.post(`${API_BASE_URL}/auth/register`, registerRequest);
}

export const loginUser = async (loginRequest) => {
    return await axios.post(`${API_BASE_URL}/auth/login`, loginRequest);
}

export const createServer = async (createServerData, token) => {
    return await axios.post(`${API_BASE_URL}/api/server/create-new-server`,
        createServerData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
}

export const createChannelApi = async (createChannelRequest, serverId, token) => {
    return await axios.post(`${API_BASE_URL}/api/channel/server/${serverId}`,
        createChannelRequest,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }
    );
}

export const getAllUserServers = async (token) => {
    return await axios.get(`${API_BASE_URL}/api/server/user/get-all-servers`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
}

export const joinServer = async (token, serverId) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/api/server/join-server`,
            { serverId },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const getChannelsByServerId = async (token, serverId) => {
    const response = await axios.get(`${API_BASE_URL}/api/channel/server/${serverId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
    return response;
}