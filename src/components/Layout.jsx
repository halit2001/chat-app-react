import ServerSidebar from '../components/ServerSidebar';
import MainSidebar from '../components/MainSidebar'
import Header from '../components/Header'
import MainContent from '../components/MainContent'
import '../styles/Layout.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperclip } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createChannel } from '../features/channels/channelSlice';
import useServerActions from '../hooks/useServerActions';
import { WebSocketProvider } from '../context/WebSocketContext';

function Layout() {
    const [showJoinServerModal, setShowJoinServerModal] = useState(false);
    const [showCreateServerModal, setShowCreateServerModal] = useState(false);
    const [showCreateChannelModal, setShowCreateChannelModal] = useState(false);
    const { selectedServer } = useSelector(state => state.servers)
    const [createChannelFormData, setCreateChannelFormData] = useState({
        channelName: '',
        description: '',
        channelType: 'text',
        isPrivate: false,
        topics: ''
    });
    const [createServerFormData, setCreateServerFormData] = useState({
        serverName: '',
        description: '',
        file: null
    });
    const dispatch = useDispatch();

    const [joinServerId, setJoinServerId] = useState('');
    const { handleCreateServer, handleFileChange, handleJoinServer } = useServerActions();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCreateChannelFormData(prev => (
            {
                ...prev,
                [name]: value,
            }
        ));
    }

    const handlePrivacyChange = (e) => {
        setCreateChannelFormData(prev => ({
            ...prev,
            isPrivate: e.target.checked,
        }));
    };

    const onFileChangeWrapper = (e) => {
        handleFileChange(e, setCreateServerFormData);
    }

    const onCreateServerClick = async () => {
        const success = await handleCreateServer(createServerFormData);
        if (success) {
            setShowCreateServerModal(false);
            setCreateServerFormData({ serverName: '', description: '', file: null });
        }
    };

    const onJoinServerClick = async () => {
        const success = await handleJoinServer(joinServerId);
        if (success) {
            setShowJoinServerModal(false);
            setJoinServerId('');
        }
    }

    const onCreateChannelClick = async () => {
        const requestBody = {
            channelName: createChannelFormData.channelName,
            isPrivate: createChannelFormData.isPrivate,
            channelType: createChannelFormData.channelType,
            description: createChannelFormData.description,
            topic: createChannelFormData.topics.split(',').map(t => t.trim()),
        };

        try {
            const serverId = selectedServer.id;
            const resultAction = await dispatch(createChannel({
                channelData: requestBody,
                serverId,
            }));
            if (createChannel.fulfilled.match(resultAction)) {
                setShowCreateChannelModal(false);
            }
        } catch (error) {
            console.error("Failed to create channel:", error);
        }
    }

    return (
        <WebSocketProvider>
            <div className="layout">
                <ServerSidebar setShowCreateServerModal={setShowCreateServerModal}
                    setShowJoinServerModal={setShowJoinServerModal} />
                <MainSidebar setShowCreateChannelModal={setShowCreateChannelModal} />
                <div className="main-area">
                    <Header />
                    <MainContent />
                </div>

                {showCreateChannelModal && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <h2>Create Channel</h2>
                            <input
                                type="text"
                                placeholder="Channel Name"
                                name="channelName"
                                value={createChannelFormData.channelName}
                                onChange={handleInputChange}
                            />

                            <textarea
                                placeholder="Description"
                                name="description"
                                value={createChannelFormData.description}
                                onChange={handleInputChange}
                            />

                            <div className="form-group">
                                <label htmlFor="channelType">Channel Type</label>
                                <select
                                    id="channelType"
                                    name="channelType"
                                    value={createChannelFormData.channelType}
                                    onChange={handleInputChange}
                                    className="form-select"
                                >
                                    <option value="text">Text</option>
                                    <option value="announcement">Announcement</option>
                                    <option value="voice">Voice</option>
                                </select>
                            </div>

                            <input
                                type="text"
                                placeholder="Topics (e.g. general, help, marketing)"
                                name="topics"
                                value={createChannelFormData.topics}
                                onChange={handleInputChange}
                            />
                            <small>Topics should be separated by commas.</small>

                            <div className="form-group  privacy-option">
                                <label>
                                    <input
                                        type="checkbox"
                                        name="isPrivate"
                                        checked={createChannelFormData.isPrivate}
                                        onChange={handlePrivacyChange}
                                    />
                                    Private Channel
                                </label>
                            </div>


                            <div>
                                <button onClick={onCreateChannelClick} className="onboarding-btn onboarding-create-btn">Create</button>
                                <button onClick={() => setShowCreateChannelModal(false)} className="onboarding-btn onboarding-join-btn" style={{ marginLeft: '1rem' }}>Cancel</button>
                            </div>

                        </div>
                    </div>
                )
                }

                {
                    showCreateServerModal && (
                        <div className="modal-overlay">
                            <div className="modal-content">
                                <h2>Create Server</h2>
                                <input
                                    type="text"
                                    placeholder="Servername"
                                    value={createServerFormData.serverName}
                                    onChange={(e) => setCreateServerFormData(prev => ({ ...prev, serverName: e.target.value }))}
                                />
                                <textarea
                                    placeholder="Description"
                                    value={createServerFormData.description}
                                    onChange={(e) => setCreateServerFormData(prev => ({ ...prev, description: e.target.value }))}
                                />
                                <div className="file-upload">
                                    <input
                                        type="file"
                                        id="icon-upload"
                                        accept="image/*"
                                        style={{ display: 'none' }}
                                        onChange={onFileChangeWrapper}
                                    />
                                    <label htmlFor="icon-upload" className="upload-label">
                                        <FontAwesomeIcon icon={faPaperclip} size="1x" style={{ cursor: 'pointer' }} />
                                        <span style={{ marginLeft: 8 }}>{createServerFormData.file ? createServerFormData.file.name : 'Upload server icon'}</span>
                                    </label>
                                </div>
                                <div style={{ marginTop: '1rem' }}>
                                    <button onClick={onCreateServerClick} className="onboarding-btn onboarding-create-btn">Create</button>
                                    <button onClick={() => setShowCreateServerModal(false)} className="onboarding-btn onboarding-join-btn" style={{ marginLeft: '1rem' }}>Cancel</button>
                                </div>
                            </div>
                        </div>
                    )
                }

                {
                    showJoinServerModal && (
                        <div className="modal-overlay">
                            <div className="join-modal-content">
                                <h2>Join Server</h2>
                                <input
                                    type="text"
                                    placeholder="Enter Server Id"
                                    value={joinServerId}
                                    onChange={(e) => setJoinServerId(e.target.value)}
                                />
                                <div style={{ marginTop: '1rem' }} className='modal-buttons'>
                                    <button onClick={onJoinServerClick} className="join-btn">Join</button>
                                    <button onClick={() => setShowJoinServerModal(false)} className="join-cancel-btn" style={{ marginLeft: '1rem' }}>Cancel</button>
                                </div>
                            </div>
                        </div>
                    )
                }
            </div >
        </WebSocketProvider>
    )
}

export default Layout
