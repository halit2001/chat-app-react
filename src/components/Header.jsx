import React from 'react'
import '../styles/Header.css';

function Header() {
    return (
        <div className="header">
            <div className="header-actions">
                <input type="text" placeholder="Search..." />
                <button className="user-profile">
                    <span className="avatar"></span>
                </button>
            </div>
        </div>
    )
}

export default Header
