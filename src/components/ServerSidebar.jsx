import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import '../styles/ServerSidebar.css';
import { selectServer } from '../features/servers/serverSlice';

function ServerSidebar({ setShowCreateServerModal, setShowJoinServerModal }) {
    const servers = useSelector((state) => state.servers.list);
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef(null)
    const handleAddServerClick = () => {
        setShowMenu(prev => !prev);
    };
    const dispatch = useDispatch();
    const { selectedServer } = useSelector((state) => state.servers)

    const getInitials = (name) => {
        if (!name) return '';
        return name.substring(0, 2).toUpperCase();
    };

    useEffect(() => {
        function handleClickOutside(event) {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setShowMenu(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleCreateServerOptionClick = () => {
        setShowCreateServerModal(true);
        setShowMenu(false);
    }

    const handleJoinServerOptionClick = () => {
        setShowJoinServerModal(true);
        setShowMenu(false);
    }

    const handleSelectedServer = (server) => {
        dispatch(selectServer(server));
    }
    return (
        <div className="server-sidebar">
            <button className="add-server" onClick={handleAddServerClick}>+</button>
            {showMenu && (
                <div className="add-server-menu" ref={menuRef}>
                    <div className="menu-item" onClick={handleCreateServerOptionClick}>
                        Create Server
                    </div>
                    <div className="menu-item" onClick={handleJoinServerOptionClick}>
                        Join Server
                    </div>
                </div>
            )}
            {servers.map(server => (
                <div className={`server-icon ${selectedServer && selectedServer.id === server.id ? 'active' : ''}`} key={server.id} onClick={() => handleSelectedServer(server)}>
                    {server.iconUrl
                        ?
                        <img src={server.iconUrl} alt={server.serverName} style={{ width: '40px', height: '40px', borderRadius: '8px' }} />
                        :
                        <span>{getInitials(server.serverName)}</span>
                    }
                </div>
            ))}
        </div>
    )
}

export default ServerSidebar
