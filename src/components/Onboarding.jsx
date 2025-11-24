import { useState } from 'react';
import '../styles/Onboarding.css';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperclip } from '@fortawesome/free-solid-svg-icons';
import useServerActions from '../hooks/useServerActions';

function Onboarding() {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    serverName: '',
    description: '',
    file: null
  });
  const [joinServerId, setJoinServerId] = useState('');
  const { handleCreateServer, handleFileChange, handleJoinServer } = useServerActions()
  const navigate = useNavigate();

  const onCreateServerClick = async () => {
    const success = await handleCreateServer(formData);
    if (success) {
      setShowModal(false);
      setFormData({ serverName: '', description: '', file: null });
      navigate('/app');
    }
  };

  const onFileChangeWrapper = (e) => {
    handleFileChange(e, setFormData);
  };

  const onJoinServerClick = async () => {
    const success = await handleJoinServer(joinServerId);
    if (success) {
      setJoinServerId('');
      navigate('/app');
    }
  };

  return (
    <div className="onboarding-wrapper">
      <div className="onboarding-card">
        <h1>Welcome to EchoLink!</h1>
        <p>Start by creating a new server or join one with an invite code.</p>

        <div className="onboarding-actions">
          <button
            className="onboarding-btn onboarding-create-btn"
            onClick={() => setShowModal(true)}
          >
            Create Server
          </button>

          <div className="join-section">
            <input
              type="text"
              placeholder="Enter Server ID"
              className="invite-input"
              value={joinServerId}
              onChange={(e) => setJoinServerId(e.target.value)}
            />
            <button className="onboarding-btn onboarding-join-btn" onClick={onJoinServerClick} >Join</button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Create Server</h2>
            <input
              type="text"
              placeholder="Server Name"
              value={formData.serverName}
              onChange={(e) => setFormData(prev => ({ ...prev, serverName: e.target.value }))}
            />
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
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
                <span style={{ marginLeft: 8 }}>{formData.file ? formData.file.name : 'Upload Server Icon'}</span>
              </label>
            </div>
            <div style={{ marginTop: '1rem' }}>
              <button onClick={onCreateServerClick} className="onboarding-btn onboarding-create-btn">Create</button>
              <button onClick={() => setShowModal(false)} className="onboarding-btn onboarding-join-btn" style={{ marginLeft: '1rem' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


export default Onboarding
