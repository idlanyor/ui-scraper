import React, { useState } from 'react';
import { Send, Image as ImageIcon, Sparkles, Loader2, User, Bot, MessageSquare } from 'lucide-react';

const Ai = () => {
  const [activeTab, setActiveTab] = useState('chat');
  const [chatPrompt, setChatPrompt] = useState('');
  const [imagePrompt, setImagePrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const [generatedImage, setGeneratedImage] = useState(null);

  const handleChat = async (e) => {
    e.preventDefault();
    if (!chatPrompt.trim()) return;

    const userMessage = { role: 'user', content: chatPrompt };
    setChatHistory((prev) => [...prev, userMessage]);
    setChatPrompt('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: chatPrompt, model: 'openai' }),
      });
      const data = await response.json();
      
      if (data.result) {
        setChatHistory((prev) => [...prev, { role: 'bot', content: data.result }]);
      } else {
        setChatHistory((prev) => [...prev, { role: 'bot', content: "Sorry, I couldn't process that request." }]);
      }
    } catch (error) {
      setChatHistory((prev) => [...prev, { role: 'bot', content: 'Error connecting to the server.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleImageGen = async (e) => {
    e.preventDefault();
    if (!imagePrompt.trim()) return;

    setLoading(true);
    setGeneratedImage(null);

    try {
      const response = await fetch('/api/ai/image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: imagePrompt }),
      });
      const data = await response.json();
      
      if (data.url) {
        setGeneratedImage(data.url);
      }
    } catch (error) {
      alert('Error generating image');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Sparkles className="text-indigo-600" size={36} />
            AI Assistant
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Next-gen intelligence at your service.</p>
        </div>
        
        <div className="flex bg-[var(--bg-primary)] p-1 border-2 border-[var(--border-color)]">
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-6 py-2 font-black uppercase tracking-widest text-[10px] transition-all ${activeTab === 'chat' ? 'bg-indigo-600 text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
          >
            Chat Interface
          </button>
          <button
            onClick={() => setActiveTab('image')}
            className={`px-6 py-2 font-black uppercase tracking-widest text-[10px] transition-all ${activeTab === 'image' ? 'bg-indigo-600 text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
          >
            Visual Engine
          </button>
        </div>
      </div>

      <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] overflow-hidden">
        {activeTab === 'chat' ? (
          <div className="flex flex-col h-[650px]">
            {/* Chat History */}
            <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar bg-[var(--bg-secondary)]/30">
              {chatHistory.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-30">
                  <div className="w-20 h-20 border-4 border-[var(--border-color)] flex items-center justify-center">
                    <MessageSquare size={40} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-black uppercase tracking-[0.2em] text-sm">System Ready</p>
                    <p className="text-xs font-bold">Awaiting user input sequence...</p>
                  </div>
                </div>
              ) : (
                chatHistory.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex max-w-[85%] gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-10 h-10 shrink-0 border-2 border-[var(--border-color)] flex items-center justify-center font-black text-xs ${msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-[var(--bg-primary)] text-[var(--text-primary)]'}`}>
                        {msg.role === 'user' ? 'USR' : 'SYS'}
                      </div>
                      <div className={`p-5 border-2 ${msg.role === 'user' ? 'bg-indigo-600/5 border-indigo-600 text-[var(--text-primary)]' : 'bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-primary)]'}`}>
                        <p className="whitespace-pre-wrap text-sm leading-relaxed font-medium">{msg.content}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
              {loading && (
                <div className="flex justify-start animate-pulse">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 border-2 border-indigo-600 bg-indigo-600/20" />
                    <div className="p-5 border-2 border-dashed border-indigo-600 bg-indigo-600/5">
                      <Loader2 className="animate-spin text-indigo-600" size={20} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <form onSubmit={handleChat} className="p-6 bg-[var(--bg-primary)] border-t-2 border-[var(--border-color)]">
              <div className="flex gap-4">
                <input
                  type="text"
                  value={chatPrompt}
                  onChange={(e) => setChatPrompt(e.target.value)}
                  placeholder="Enter command or question..."
                  className="flex-1 bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] px-5 py-4 text-[var(--text-primary)] focus:outline-none focus:border-indigo-600 transition-all font-medium"
                />
                <button
                  type="submit"
                  disabled={loading || !chatPrompt.trim()}
                  className="px-8 bg-indigo-600 text-white font-black uppercase tracking-widest text-xs hover:opacity-90 disabled:opacity-50 transition-all flex items-center gap-2"
                >
                  <Send size={16} />
                  Execute
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="p-10 space-y-10">
            <form onSubmit={handleImageGen} className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-[0.3em]">Visual Parameter Specification</label>
                <textarea
                  value={imagePrompt}
                  onChange={(e) => setImagePrompt(e.target.value)}
                  placeholder="Define visual elements, style, and composition..."
                  rows="4"
                  className="w-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-5 text-[var(--text-primary)] focus:outline-none focus:border-indigo-600 transition-all font-medium resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={loading || !imagePrompt.trim()}
                className="w-full py-5 bg-indigo-600 text-white font-black uppercase tracking-widest text-sm hover:opacity-90 transition-all flex items-center justify-center space-x-3 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" /> : <ImageIcon size={20} />}
                <span>{loading ? 'Synthesizing...' : 'Generate Visual Output'}</span>
              </button>
            </form>

            {generatedImage && (
              <div className="space-y-4 animate-in zoom-in-95 duration-700">
                <div className="relative group border-4 border-[var(--border-color)] p-1 bg-[var(--bg-primary)]">
                  <img src={generatedImage} alt="Generated Output" className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-500" />
                  <div className="absolute inset-0 bg-indigo-600/90 opacity-0 group-hover:opacity-100 transition-all flex flex-col items-center justify-center gap-4 text-white p-8 text-center">
                    <p className="font-black uppercase tracking-[0.2em]">Visual Synthesis Complete</p>
                    <a
                      href={generatedImage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-10 py-3 border-2 border-white font-black uppercase tracking-widest text-xs hover:bg-white hover:text-indigo-600 transition-all"
                    >
                      Export Original
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Ai;
