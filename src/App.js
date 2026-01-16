import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      liked: false,
      saved: false,
      likes: 1234
    };
  }

  handleLike = () => {
    this.setState(prevState => ({
      liked: !prevState.liked,
      likes: prevState.liked ? prevState.likes - 1 : prevState.likes + 1
    }));
  };

  handleSave = () => {
    this.setState(prevState => ({ saved: !prevState.saved }));
  };

  render() {
    return (
      <div className="container">
        <div className="post-card">

          {/* Header */}
          <div className="post-header">
            <div className="header-left">
              <div className="profile-pic-wrapper">
                <img
                  src="https://i.pravatar.cc/150?img=47"
                  alt="profile"
                  className="profile-pic"
                />
              </div>
              <div className="header-info">
                <span className="username">vaishnavi_dev</span>
                <span className="location">Mumbai, India</span>
              </div>
            </div>
            <button className="more-options">•••</button>
          </div>

          {/* Post Image */}
          <div className="post-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop"
              alt="post"
              className="post-image"
            />
          </div>

          {/* Actions */}
          <div className="post-actions">
            <div className="actions-left">
              <button 
                className={`action-btn ${this.state.liked ? 'liked' : ''}`}
                onClick={this.handleLike}
              >
                {this.state.liked ? (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#ed4956">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                ) : (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                )}
              </button>
              <button className="action-btn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                </svg>
              </button>
              <button className="action-btn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </div>
            <button 
              className={`action-btn save-btn ${this.state.saved ? 'saved' : ''}`}
              onClick={this.handleSave}
            >
              {this.state.saved ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                </svg>
              )}
            </button>
          </div>

          {/* Likes */}
          <div className="post-likes">
            <strong>{this.state.likes.toLocaleString()} likes</strong>
          </div>

          {/* Caption */}
          <div className="post-caption">
            <span className="username">vaishnavi_dev</span>
            <span className="caption-text"> Exploring the mountains 🏔️ Living my best life in nature! The view from up here is absolutely breathtaking ✨🌿</span>
          </div>

          {/* Comments */}
          <div className="post-comments">
            <button className="view-comments">View all 89 comments</button>
          </div>

          {/* Timestamp */}
          <div className="post-time">
            2 HOURS AGO
          </div>

          {/* Add Comment */}
          <div className="add-comment">
            <input type="text" placeholder="Add a comment..." />
            <button className="post-btn">Post</button>
          </div>

        </div>
      </div>
    );
  }
}

export default App;
