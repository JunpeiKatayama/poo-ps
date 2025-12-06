"use client";

import { useState, useEffect, useRef } from "react";

interface Post {
  id: string;
  text: string;
  createdAt: number;
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const fetchPosts = async () => {
    try {
      const res = await fetch("/api/posts");
      const data = await res.json();
      setPosts(data);
    } catch (e) {
      console.error("Failed to fetch posts", e);
    }
  };

  useEffect(() => {
    fetchPosts();
    const interval = setInterval(fetchPosts, 3000); // Poll every 3 seconds
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    setLoading(true);
    try {
      await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });
      setInput("");
      fetchPosts();
    } catch (e) {
      console.error("Failed to post", e);
    } finally {
      setLoading(false);
      // Keep focus on input if needed, or allow refetch to handle scroll
    }
  };

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [posts]);

  return (
    <main>
      <div className="main-container">
        {/* Header */}
        <header className="app-header">
          <h1 className="brand-title">
            poo.ps
          </h1>
          <div className="live-indicator">
            <span className="status-dot"></span>
            <span>Live Sync</span>
          </div>
        </header>

        {/* Chat Area */}
        <div ref={scrollRef} className="chat-area">
          {posts.length === 0 ? (
            <div className="empty-state">
              <p>The canvas is empty...</p>
            </div>
          ) : (
            posts.map((post) => {
               // Calculate time remaining
               const age = Date.now() - post.createdAt;
               const minutesLeft = Math.max(0, 45 - Math.floor(age / 60000));
               
               return (
                <div key={post.id} className="message-row">
                  <div className="message-bubble">
                    {post.text}
                  </div>
                  <div className="message-meta">
                    {minutesLeft}m left
                  </div>
                </div>
               );
            })
          )}
        </div>

        {/* Input Area */}
        <div className="input-area">
          <form onSubmit={handleSubmit} className="input-form">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Leave your mark..."
              className="chat-input"
              disabled={loading}
              autoFocus
            />
            <button 
              type="submit" 
              disabled={loading || !input.trim()}
              className="send-btn"
            >
              {loading ? "..." : "Post"}
            </button>
          </form>
        </div>
      </div>
      
      <div style={{ 
        marginTop: '20px', 
        fontSize: '0.7rem', 
        opacity: 0.3, 
        letterSpacing: '2px',
        textTransform: 'uppercase'
      }}>
        Ephemeral • Anonymous • Premium
      </div>
    </main>
  );
}
