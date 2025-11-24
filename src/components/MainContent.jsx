import '../styles/MainContent.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { useSelector } from 'react-redux';
import { useWebSocket } from '../context/WebSocketContext';
import { useEffect, useState } from 'react';


function MainContent() {
  const { selectedChannel } = useSelector(state => state.channels)
  const { messages, sendMessage } = useWebSocket();
  const [input, setInput] = useState("");
  const [channelMessages, setChannelMessages] = useState([]);

  useEffect(() => {
    if (selectedChannel) {
      sendMessage({
        action: "join",
        channelId: selectedChannel.id
      });
    }
  }, [selectedChannel]);

  useEffect(() => {
    if (!selectedChannel) return;
    const filteredMessages = messages.filter((msg) => msg.channelId === selectedChannel.id);
    setChannelMessages(filteredMessages);
  }, [messages, selectedChannel]);

  const handleSend = () => {
    if (!input.trim() || !selectedChannel) return;
    sendMessage({
      action: "send_message",
      channelId: selectedChannel.id,
      content: input,
    });
    setInput("");
  }

  if (!selectedChannel) {
    return (
      <div className="main-content">
        <div className="no-channel">
          <p>Please select a channel from the sidebar.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="channel-header">
        <div className="channel-title">
          <span>#{selectedChannel.channelName}</span>

          <span>{selectedChannel.description}</span>
        </div>
      </div>
      <div className="message-list">
        <div className="message-list">
          {channelMessages.length > 0 ? (
            channelMessages.map((msg, index) => (
              <p key={index}>
                <strong>{msg.from || "User"}:</strong> {msg.content}
              </p>
            ))
          ) : (
            <p>No messages yet in this channel.</p>
          )}
        </div>
      </div>
      <div className="message-input-area">
        <input
          type="text"
          placeholder={`Send a message to #${selectedChannel.channelName}`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button className="send-button" onClick={handleSend}>
          <FontAwesomeIcon
            icon={faPaperPlane}
            style={{ fontSize: "20px", color: "#333" }}
          />
        </button>
      </div>
    </div>
  );
}

export default MainContent
