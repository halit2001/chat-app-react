import React, { useEffect } from 'react'
import '../styles/MainSidebar.css';
import { useDispatch, useSelector } from 'react-redux';
import { fetchChannels, setSelectedChannel } from '../features/channels/channelSlice';

function MainSidebar({setShowCreateChannelModal}) {
    const dispatch = useDispatch();
    const { selectedServer } = useSelector((state) => state.servers);
    const token = useSelector(state => state.signIn.token);
    const { channels, loading, error } = useSelector((state) => state.channels);

    useEffect(() => {
        if (selectedServer?.id) {
            dispatch(fetchChannels({ token, serverId: selectedServer.id }));
        }
    }, [selectedServer?.id])

    const handleCreateChannelOptionClick = () => {
        setShowCreateChannelModal(true);
    }

    return (
        <div className="main-sidebar">
            <div className="workspace-info">
                <span>{selectedServer != null ? selectedServer.serverName : `Select A Server`}</span>
            </div>

            <nav className="navigation">
                <ul>
                    <li><button>Insights</button></li>
                    <li><button>Threads</button></li>
                    <li><button>All DMs</button></li>
                    <li><button>Drafts</button></li>
                    <li><button>Saved Item</button></li>
                </ul>
            </nav>

            <div className="channels">
                <div className="section-header">
                    <span>CHANNELS</span>
                    <button className="add-section-button" onClick={handleCreateChannelOptionClick}>+</button>
                </div>
                <ul>
                    {loading && <li style={{ listStyleType: 'none', height: '40px' }}> 
                        <div className="centered-loader">
                            <span className="loader"></span>
                        </div>
                    </li>}
                    {error && <li><button className="error-message">Hata: {error}</button></li>}
                    {
                        !loading && !error && channels && channels.length > 0 ?
                            (
                                channels.map(channel => (
                                    <li key={channel.id}>
                                        <button onClick={() => dispatch(setSelectedChannel(channel))}>{channel.channelName}</button>
                                    </li>
                                ))
                            )
                            :
                            (!loading && selectedServer && channels && channels.length === 0 &&
                                (
                                    <li><button>There are no channels</button></li>
                                )
                            )
                    }
                </ul>
            </div>

            <div className="direct-messages">
                <div className="section-header">
                    <span>DIRECT MESSAGES</span>
                    <button className="add-section-button">+</button>
                </div>
                <ul>
                    <li><button><span className="user-icon"></span> Joann Frady</button></li>
                    <li><button><span className="user-icon"></span> Mariana Ramirez</button></li>
                    <li><button><span className="user-icon"></span> Arthuio Wertz</button></li>
                    <li><button><span className="user-icon"></span> Harrison Hurt</button></li>
                </ul>
            </div>

            <button className="add-button">+</button>
        </div>

    )
}

export default MainSidebar
