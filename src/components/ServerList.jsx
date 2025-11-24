import React, {useState} from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { selectServer } from '../features/servers/serverSlice';

function ServerList() {
  const servers = useSelector((state) => state.servers.list)
  const dispatch = useDispatch();
  const [activeServer, setActiveServer] = useState(null);

  const handleClick = (server) => {
    dispatch(selectServer(server));
    setActiveServer(server.id);
  }

  return (
    <div className="server-list">
      {servers.map(server => (
        <div className={`server-item ${activeServer === server.id ? 'active' : ''}`} key={server.id} onClick={() => handleClick(server)} yu>
          <img src={require(`../assets/${server.icon}`)} alt={server.name} className='server-icon' />
        </div>
      ))}
    </div>
  )
}

export default ServerList
