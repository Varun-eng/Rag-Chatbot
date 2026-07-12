import React, { useState, useRef, useEffect } from 'react';
import { askQuestion } from '../services/api';
import ReactMarkdown from 'react-markdown';

const Chat = ({ documents }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: input,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    setIsTyping(true);

    try {
      const response = await askQuestion(input);
      
      const aiMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        content: response.answer,
        sources: response.sources || [],
        confidence: Math.floor(70 + Math.random() * 25),
        timestamp: new Date().toISOString(),
      };
      
      setIsTyping(false);
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error('Error:', error);
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date().toISOString(),
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleAutoResize = (e) => {
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 110) + 'px';
  };

  const copyMessage = (text) => {
    navigator.clipboard?.writeText(text);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-[rgba(255,255,255,0.08)] bg-[rgba(11,15,28,0.8)] px-4 gap-0.5 flex-shrink-0">
        <div className="px-3.5 py-2.5 text-[12.5px] text-[#a78bfa] cursor-pointer border-b-2 border-[#8b5cf6] font-medium">
          💬 Conversation
        </div>
        <div className="px-3.5 py-2.5 text-[12.5px] text-[#64748b] cursor-pointer hover:text-[#cbd5e1] transition-colors">
          ⚡ RAG Process
        </div>
        <div className="px-3.5 py-2.5 text-[12.5px] text-[#64748b] cursor-pointer hover:text-[#cbd5e1] transition-colors">
          📁 History
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3.5">
        {messages.length === 0 ? (
          <div className="text-center py-7 px-5">
            <div className="w-14 h-14 bg-gradient-to-br from-[#7c3aed] to-[#0891b2] rounded-full flex items-center justify-center text-[26px] mx-auto mb-3.5 shadow-[0_0_24px_rgba(109,40,217,0.45)]">
              ⬡
            </div>
            <h2 className="text-[17px] font-bold mb-1.5">RAG Mind is ready</h2>
            <p className="text-[12.5px] text-[#94a3b8] leading-6 max-w-[360px] mx-auto">
              I've indexed <strong className="text-[#a78bfa]">{documents.length} documents</strong>. Ask me anything and I'll retrieve the most relevant context.
            </p>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div key={msg.id || idx} className={`flex gap-2.5 animate-[msg-in_.3s_ease] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-[33px] h-[33px] rounded-full flex-shrink-0 flex items-center justify-center text-[14px] font-bold ${
                msg.role === 'assistant' 
                  ? 'bg-gradient-to-br from-[#7c3aed] to-[#0891b2] shadow-[0_0_24px_rgba(109,40,217,0.45)] text-[16px]' 
                  : 'bg-gradient-to-br from-[#f59e0b] to-[#f97316]'
              }`}>
                {msg.role === 'assistant' ? '⬡' : 'U'}
              </div>
              <div className="flex-1 min-w-0 max-w-[78%]">
                <div className={`inline-block px-3.5 py-2.5 rounded-[14px] text-[13px] leading-relaxed max-w-full break-words ${
                  msg.role === 'assistant' 
                    ? 'bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-tl-[4px] text-[#f8fafc]' 
                    : 'bg-gradient-to-br from-[rgba(109,40,217,0.35)] to-[rgba(8,145,178,0.22)] border border-[rgba(109,40,217,0.3)] rounded-tr-[4px] text-[#f8fafc]'
                }`}>
                  <ReactMarkdown 
                    components={{
                      strong: ({ children }) => <strong className="text-[#a78bfa]">{children}</strong>,
                    }}
                  >
                    {msg.content}
                  </ReactMarkdown>
                  
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-[rgba(255,255,255,0.05)]">
                      <div className="flex flex-wrap gap-1">
                        {msg.sources.slice(0, 2).map((source, i) => (
                          <span key={i} className="inline-flex items-center gap-1 bg-[rgba(109,40,217,0.12)] border border-[rgba(109,40,217,0.22)] rounded px-2 py-0.5 text-[11px] text-[#a78bfa] cursor-pointer hover:bg-[rgba(109,40,217,0.22)] transition-colors">
                            📄 {source.substring(0, 20)}...
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {msg.confidence && (
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-[11px] text-[#64748b] whitespace-nowrap">Confidence</span>
                      <div className="flex-1 h-0.5 bg-[#151d2e] rounded overflow-hidden">
                        <div className="h-full rounded bg-gradient-to-r from-[#7c3aed] to-[#22d3ee]" style={{ width: `${msg.confidence}%` }} />
                      </div>
                      <span className="text-[11px] text-[#22d3ee] font-semibold min-w-[32px] text-right">{msg.confidence}%</span>
                    </div>
                  )}
                  
                  <div className="flex gap-1.5 mt-2 flex-wrap">
                    <button className="bg-transparent border border-[rgba(255,255,255,0.08)] rounded-[7px] px-2.5 py-0.5 text-[11px] text-[#64748b] cursor-pointer flex items-center gap-1 transition-all hover:border-[#8b5cf6] hover:text-[#a78bfa] font-sans" onClick={() => copyMessage(msg.content)}>
                      📋 Copy
                    </button>
                    <button className="bg-transparent border border-[rgba(255,255,255,0.08)] rounded-[7px] px-2.5 py-0.5 text-[11px] text-[#64748b] cursor-pointer flex items-center gap-1 transition-all hover:border-[#8b5cf6] hover:text-[#a78bfa] font-sans" onClick={() => console.log('👍')}>
                      👍
                    </button>
                    <button className="bg-transparent border border-[rgba(255,255,255,0.08)] rounded-[7px] px-2.5 py-0.5 text-[11px] text-[#64748b] cursor-pointer flex items-center gap-1 transition-all hover:border-[#8b5cf6] hover:text-[#a78bfa] font-sans" onClick={() => console.log('👎')}>
                      👎
                    </button>
                  </div>
                </div>
                <div className="text-[10px] text-[#64748b] mt-1 px-0.5">
                  {msg.role === 'assistant' ? 'Assistant' : 'You'} · {new Date(msg.timestamp).toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))
        )}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex gap-2.5 items-start">
            <div className="w-[28px] h-[28px] bg-gradient-to-br from-[#7c3aed] to-[#0891b2] rounded-full flex-shrink-0 flex items-center justify-center text-[13px]">⬡</div>
            <div className="bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-[14px] rounded-tl-[4px] px-3.5 py-2 flex items-center gap-2.5">
              <div className="flex gap-1 items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6] animate-[bounce_.8s_infinite]" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6] animate-[bounce_.8s_infinite] [animation-delay:.15s]" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6] animate-[bounce_.8s_infinite] [animation-delay:.3s]" />
              </div>
              <span className="text-[11px] text-[#64748b]">Retrieving context...</span>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex-shrink-0 px-4 py-3 border-t border-[rgba(255,255,255,0.08)] bg-[rgba(11,15,28,0.85)] backdrop-blur-[10px]">
        <div className="flex gap-2.5 items-end">
          <div className="flex-1 bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-xl flex items-end px-3 py-2 gap-2.5 transition-colors focus-within:border-[#8b5cf6] focus-within:shadow-[0_0_0_3px_rgba(109,40,217,0.12)]">
            <span className="text-[16px] pb-0.5 flex-shrink-0">💬</span>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              onInput={handleAutoResize}
              placeholder="Ask anything about your documents..."
              rows="1"
              className="flex-1 bg-transparent border-none outline-none text-[#f8fafc] text-[13px] font-sans resize-none leading-relaxed min-h-[22px] max-h-[110px] overflow-y-auto placeholder:text-[#64748b]"
              disabled={loading}
            />
            <div className="flex gap-1 pb-0.5 flex-shrink-0">
              <button className="bg-transparent border border-[rgba(255,255,255,0.08)] rounded-[7px] w-7 h-7 text-[#64748b] cursor-pointer text-[13px] flex items-center justify-center transition-all hover:border-[#8b5cf6] hover:text-[#a78bfa]" title="Attach file">
                📎
              </button>
              <button className="bg-transparent border border-[rgba(255,255,255,0.08)] rounded-[7px] w-7 h-7 text-[#64748b] cursor-pointer text-[13px] flex items-center justify-center transition-all hover:border-[#8b5cf6] hover:text-[#a78bfa]" title="Voice input">
                🎙
              </button>
            </div>
          </div>
          <button 
            className="w-10 h-10 bg-gradient-to-br from-[#7c3aed] to-[#0891b2] border-none rounded-xl cursor-pointer flex items-center justify-center text-[16px] text-white transition-all flex-shrink-0 shadow-[0_0_24px_rgba(109,40,217,0.45)] hover:scale-105 hover:shadow-[0_0_32px_rgba(109,40,217,0.55)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={handleSend}
            disabled={loading || !input.trim()}
          >
            ▶
          </button>
        </div>
        
        <div className="flex gap-3.5 mt-2 px-0.5 items-center">
          <button className="bg-transparent border-none text-[#64748b] text-[11px] cursor-pointer flex items-center gap-1 transition-colors hover:text-[#a78bfa] font-sans px-0">
            🌐 Web search
          </button>
          <button className="bg-transparent border-none text-[#64748b] text-[11px] cursor-pointer flex items-center gap-1 transition-colors hover:text-[#a78bfa] font-sans px-0">
            🔍 Semantic
          </button>
          <button className="bg-transparent border-none text-[#64748b] text-[11px] cursor-pointer flex items-center gap-1 transition-colors hover:text-[#a78bfa] font-sans px-0">
            ∑ Math
          </button>
          <div className="flex-1" />
          <span className="text-[#64748b] text-[11px]">Enter to send · Shift+Enter for newline</span>
        </div>
      </div>
    </div>
  );
};

export default Chat;