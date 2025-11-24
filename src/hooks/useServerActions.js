import { toast } from 'react-toastify';
import { createServer, joinServer } from '../mocks/api';

const useServerActions = () => {
    const handleFileChange = (e, setFormDataCallback) => {
        const file = e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            toast.error("Please, select only image file");
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            toast.error("The file size cannot exceed 5MB.");
            return;
        }
        setFormDataCallback(prev => ({ ...prev, file }));
    }

    const handleCreateServer = async (formDataToCreate) => {
        const { serverName, description, file } = formDataToCreate;
        console.log("onCreateServerClick - createServerFormData:", serverName, description);
        if (!serverName || !description) {
            toast.error("Please fill in all required fields.");
            return false;
        }
        const data = new FormData();
        data.append('createServerDto', new Blob([JSON.stringify({
            serverName,
            description
        })], { type: 'application/json' }));

        if (file) {
            data.append('icon', file);
        }

        try {
            const token = localStorage.getItem("token");
            if (!token) {
                toast.error("token not found.");
                return false;
            }
            await createServer(data, token);
            toast.success("Server created successfully!");
            return true;
        } catch (error) {
            toast.error("Error creating server:" + (error.response?.data?.message || error.message));
            return false;
        } 
    };

    const handleJoinServer = async (idToJoin) => {
        if (!idToJoin) {
            toast.error("Please enter a Server ID.");
            return;
        }
        try {
            const token = localStorage.getItem("token");
            const response = await joinServer(token, idToJoin);
            toast.success(response.message || "Successfully joined the server!");
            return true;
        } catch (error) {
            toast.error("Error joining server: " + (error.response?.data?.message || error.message));
            return false;
        }
    }

    return {
        handleCreateServer,
        handleFileChange,
        handleJoinServer
    };
};

export default useServerActions;