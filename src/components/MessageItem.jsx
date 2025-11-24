import React from 'react'
import '../styles/MessageItem.css';

function MessageItem({ message }) {
    return (
        <div className="message-item">
            <div className="user-avatar"></div>
            <div className="message-content">
                <div className="message-info">
                    <span>{message.user}</span>
                    <span>{message.time}</span>
                </div>
                <p>{message.text}</p>
            </div>
        </div>
    );
}

export default MessageItem
