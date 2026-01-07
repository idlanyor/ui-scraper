import React, { useState } from 'react';
import { Send, Image as ImageIcon, Sparkles, Loader2, User, Bot } from 'lucide-react';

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
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Sparkles className="text-white" size={28} />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white">AI Assistant</h2>
          <p className="text-gray-400">Powered by Pollinations AI</p>
        </div>
      </div>

      <div className="flex space-x-1 bg-gray-950 p-1 rounded-xl border border-gray-800 w-fit">
        <button
          onClick={() => setActiveTab('chat')}
          className={`px-6 py-2 rounded-lg font-medium transition-all ${activeTab === 'chat' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-gray-900'}`}
        >
          AI Chat
        </button>
        <button
          onClick={() => setActiveTab('image')}
          className={`px-6 py-2 rounded-lg font-medium transition-all ${activeTab === 'image' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-gray-900'}`}
        >
          Image Generator
        </button>
      </div>

      <div className="bg-gray-950 border border-gray-800 rounded-2xl overflow-hidden shadow-2xl">
        {activeTab === 'chat' ? (
          <div className="flex flex-col h-[600px]">
            {/* Chat History */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin scrollbar-thumb-gray-800">
              {chatHistory.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                  <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center">
                    <Bot size={32} />
                  </div>
                  <p>How can I help you today?</p>
                </div>
              ) : (
                chatHistory.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex max-w-[80%] space-x-3 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-indigo-600' : 'bg-purple-600'}`}>
                        {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                      </div>
                      <div className={`p-4 rounded-2xl ${msg.role === 'user' ? 'bg-indigo-600/10 border border-indigo-500/20 text-indigo-100 rounded-tr-none' : 'bg-gray-900 border border-gray-800 text-gray-200 rounded-tl-none'}`}>
                        <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
              {loading && (
                <div className="flex justify-start">
                  <div className="flex space-x-3">
                    <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center animate-pulse">
                      <Bot size={16} />
                    </div>
                    <div className="bg-gray-900 border border-gray-800 p-4 rounded-2xl rounded-tl-none">
                      <Loader2 className="animate-spin text-indigo-500" size={20} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <form onSubmit={handleChat} className="p-4 bg-gray-900/50 border-t border-gray-800">
              <div className="relative">
                <input
                  type="text"
                  value={chatPrompt}
                  onChange={(e) => setChatPrompt(e.target.value)}
                  placeholder="Ask me anything..."
                  className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-3 pr-12 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
                <button
                  type="submit"
                  disabled={loading || !chatPrompt.trim()}
                  className="absolute right-2 top-2 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 disabled:opacity-50 disabled:hover:bg-indigo-600 transition-colors"
                >
                  <Send size={20} />
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="p-8 space-y-6">
            <form onSubmit={handleImageGen} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 uppercase tracking-wider">Describe your image</label>
                <div className="relative">
                  <textarea
                    value={imagePrompt}
                    onChange={(e) => setImagePrompt(e.target.value)}
                    placeholder="e.g. A futuristic city with neon lights, digital art style..."
                    rows="3"
                    className="w-full bg-gray-950 border border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading || !imagePrompt.trim()}
                className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold flex items-center justify-center space-x-2 hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" /> : <ImageIcon size={20} />}
                <span>{loading ? 'Generating...' : 'Generate Masterpiece'}</span>
              </button>
            </form>

            {generatedImage && (
              <div className="space-y-4 animate-in zoom-in-95 duration-500">
                <div className="relative group rounded-xl overflow-hidden border border-gray-800 shadow-2xl">
                  <img src={generatedImage} alt="Generated" className="w-full h-auto" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <a
                      href={generatedImage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2 bg-white text-black rounded-lg font-bold hover:bg-gray-200 transition-colors"
                    >
                      View Original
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
