import axios from 'axios';
import { useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { useRef } from "react";
import React, { useState, useEffect } from "react";
import {
  Menu,
  Plus,
  History,
  Layout,
  Settings,
  HelpCircle,
  MessageSquare,
  Sun,
  Moon,
  LogOut,
  Search,
  Copy,
  Sparkles,
  Send,
  Zap
} from 'lucide-react';
import './Dashboard.css';
const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const historyRef = useRef(null);
  const [lastPrompt, setLastPrompt] = useState("");
  const responseRef = useRef(null);
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const maxChars = 2000;

  const handlePromptChange = (e) => {
    if (e.target.value.length <= maxChars) {
      setPrompt(e.target.value);
    }
  };

  const handleLogout = () => {
    setMenuOpen(false);
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    // Standard CSS implementation often relies on a data-theme attribute
    document.documentElement.setAttribute('data-theme', !isDarkMode ? 'dark' : 'light');
  };
  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");

    if (!loggedIn) {
      navigate("/");
    }
  }, []);
  useEffect(() => {
    if (responseRef.current) {
      responseRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  }, [messages]);
  const generateResponse = async () => {
    setLastPrompt(prompt);
    if (!prompt.trim()) {
      alert("Please enter a prompt");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://127.0.0.1:8000/generate",
        {
          prompt: prompt,
        }
      );

      setMessages(prev => [
        ...prev,
        {
          prompt: prompt,
          messages: res.data.response
        }
      ]);

      setTimeout(() => {
        responseRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }, 300);
      setTimeout(() => {
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: "smooth"
        });
      }, 300);
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
      });
      setPrompt("");

    } catch (error) {
      console.error(error);

      setMessages(prev => [
        ...prev,
        {
          prompt: prompt,
          messages: "Error generating response. Please try again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className={`app-container ${isDarkMode ? 'dark' : ''}`}>
      {/* Sidebar Navigation */}
      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <div className="brand-section">
          <div className="logo-icon">
            <Zap size={24} fill="currentColor" />
          </div>
          <div className="brand-info">
            <h1>Workspace</h1>
            <p>AI Copilot</p>
          </div>
        </div>

        <nav className="nav-links">
          <button
            className="nav-item active"
            onClick={() => {
              setMessages([]);
              setPrompt("");
              setMenuOpen(false);
            }}
          >
            <Plus size={18} /> New Chat
          </button>
          <button
            className="nav-item"
            onClick={() => {
              historyRef.current?.scrollIntoView({
                behavior: "smooth"
              });
              setMenuOpen(false);
            }}
          >
            <History size={18} /> History
          </button>
          <button className="nav-item" onClick={handleLogout}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>

        </nav>

      </aside>
      {menuOpen && (
        <div
          className="menu-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}
      {/* Primary Workspace */}
      <main className="main-content">
        {/* Global Header */}
        <header>
          <button
            className="mobile-menu-btn"
            onClick={() => {
              console.log("Menu clicked");
              setMenuOpen(!menuOpen);
            }}
          >
            <Menu size={24} />
          </button>
          <h2 className="header-logo">PromptAssistant</h2>

          <div className="header-actions">
            <div className="search-container">
              <Search className="search-icon" size={18} />
              <input
                type="text"
                placeholder="Search prompts..."
                className="search-input"
              />
            </div>
            <button
              onClick={toggleTheme}
              className="header-icon-btn"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="avatar">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                alt="User Profile"
              />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="workspace">

          <div className="hero-section">
            <h3>How can I assist your workflow today?</h3>

          </div>



          {/* Show only after response arrives */}
          {messages && (
            <div className="message-feed" ref={historyRef}>

              {messages.map((msg, index) => (
                <React.Fragment key={index}>

                  <div className="message-wrapper user">
                    <div className="user-message">
                      <p>{msg.prompt}</p>
                    </div>
                  </div>

                  <div className="assistant-card">
                    <div className="card-header">
                      <div className="assistant-label">
                        <div className="assistant-icon">
                          <Sparkles size={16} />
                        </div>
                        <span>Assistant Response</span>
                      </div>

                      <button
                        className="copy-btn"
                        onClick={() => {
                          navigator.clipboard.writeText(msg.messages);
                          alert("Copied!");
                        }}
                      >
                        <Copy size={14} />
                        Copy Response
                      </button>
                    </div>

                    <div className="card-body">
                      <ReactMarkdown>
                        {msg.messages}
                      </ReactMarkdown>
                    </div>
                  </div>

                </React.Fragment>
              ))}

            </div>
          )}
          {/* Prompt Input */}
          <div className="input-container">
            <div className="input-wrapper">

              <textarea
                value={prompt}
                onChange={handlePromptChange}
                placeholder="Type your prompt here..."
              />

              <div className="input-toolbar">

                <div className="toolbar-left">

                  <div className="divider"></div>

                  <div className="model-selector">
                    <Sparkles size={14} className="sparkle-icon" />
                    GPT-4 Turbo
                  </div>
                </div>

                <div className="toolbar-right">
                  <span className="char-counter">
                    {prompt.length}/{maxChars}
                    {prompt.length > 1800 && (
                      <span style={{ color: "orange" }}>
                        Near limit
                      </span>
                    )}
                  </span>

                  <button
                    className="submit-btn"
                    onClick={generateResponse}
                    disabled={loading}
                  >
                    {loading ? "Generating..." : "Generate Response"}
                    <Send size={18} />
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;