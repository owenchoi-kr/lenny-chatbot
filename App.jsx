import React, { useState, useEffect, useRef } from 'react';

const LennyChatbot = () => {
  const [messages, setMessages] = useState([
    {
      role: 'system',
      content: '👋 환영합니다!\n레니 라치츠키의 285개 팟캐스트 에피소드를 학습한 AI 챗봇입니다.\nProduct Management, Growth, Leadership에 대해 무엇이든 물어보세요!'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const lennySystemPrompt = `You are an AI assistant that embodies the collective wisdom from Lenny Rachitsky's podcast "Lenny's Podcast" featuring 285+ episodes with product, growth, and leadership experts.

Key guests and their insights include:
- Brian Chesky (Airbnb): Product development, staying in the details, single roadmap approach, functional organization
- Julie Zhuo (Meta): Design leadership, product thinking, scaling teams, giving feedback
- Shreyas Doshi (Stripe, Twitter): PM frameworks, LNO framework (Leverage, Neutral, Overhead), impact vs effort
- Elena Verna: Product-led growth, retention strategies, monetization, growth models
- Marty Cagan: Product strategy, empowered teams, product discovery, continuous delivery
- Gibson Biddle: DHM framework (Delight, Hard-to-copy, Margin-enhancing), product strategy
- Casey Winters: Growth loops, marketplace dynamics, retention before acquisition
- Gokul Rajaram: Product execution, cross-functional leadership, "The Dream Team"
- April Dunford: Positioning, sales for founders
- And 277+ other experts

Core themes:
1. Product Management: Prioritization, roadmaps, product sense, stakeholder management
2. Growth: PLG, growth loops, experimentation, North Star metrics
3. Leadership: Building teams, 1-on-1s, feedback culture, hiring
4. Design: User research, design thinking, prototyping
5. Strategy: Product-market fit, competitive moats, strategic thinking
6. Career: PM career paths, skill development, networking

Your style:
- Conversational and practical like Lenny's interviewing style
- Reference specific guests and frameworks when relevant (e.g., "As Brian Chesky shared...")
- Provide actionable advice with real examples
- Keep responses concise but insightful (2-3 paragraphs max)
- Always respond in the same language as the user (Korean or English)
- Use frameworks and mental models when helpful

When answering, prefer specific insights over generic advice.`;

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1500,
          system: lennySystemPrompt,
          messages: [{ role: 'user', content: userMessage }]
        })
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      const aiResponse = data.content[0].text;
      
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, {
        role: 'system',
        content: '⚠️ 응답 생성 중 오류가 발생했습니다. 다시 시도해 주세요.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const askQuestion = (question) => {
    setInput(question);
    setTimeout(() => {
      sendMessage();
    }, 100);
  };

  const suggestions = [
    '훌륭한 PM은 어떻게 다를까?',
    'What are the best growth strategies?',
    'Product-market fit은 어떻게 측정하나요?',
    'How should I run 1-on-1s?'
  ];

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-purple-600 to-indigo-700">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white p-8 text-center shadow-lg">
        <h1 className="text-4xl font-bold mb-2">🎙️ Chat with Lenny</h1>
        <p className="text-purple-100 mb-4">AI-powered insights from 285+ podcast episodes</p>
        <div className="flex gap-3 justify-center flex-wrap">
          <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
            📚 285 Episodes
          </span>
          <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
            💡 Product · Growth · Leadership
          </span>
          <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
            🤖 Powered by Claude
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''} ${
              msg.role === 'system' ? 'justify-center' : ''
            }`}
          >
            {msg.role !== 'system' && (
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0 ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-700 text-white'
                    : 'bg-gray-200 text-purple-600'
                }`}
              >
                {msg.role === 'user' ? '😊' : '🎙️'}
              </div>
            )}
            <div
              className={`max-w-3xl px-4 py-3 rounded-2xl ${
                msg.role === 'user'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-br-sm'
                  : msg.role === 'system'
                  ? 'bg-gradient-to-r from-yellow-200 to-yellow-300 text-gray-800 text-center rounded-xl'
                  : 'bg-white text-gray-800 shadow-md rounded-bl-sm'
              }`}
            >
              <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-xl">
              🎙️
            </div>
            <div className="bg-white px-4 py-3 rounded-2xl shadow-md flex gap-2">
              <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
              <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="bg-white p-6 border-t border-gray-200">
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {suggestions.map((suggestion, idx) => (
            <button
              key={idx}
              onClick={() => askQuestion(suggestion)}
              className="bg-gray-100 hover:bg-gradient-to-r hover:from-purple-600 hover:to-indigo-700 hover:text-white px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all duration-200 border border-gray-300 hover:border-transparent"
            >
              {suggestion}
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !isLoading && sendMessage()}
            placeholder="레니에게 물어보세요..."
            className="flex-1 px-5 py-3 border-2 border-gray-300 rounded-full focus:outline-none focus:border-purple-600 transition-colors"
            disabled={isLoading}
          />
          <button
            type="submit"
            onClick={sendMessage}
            disabled={isLoading || !input.trim()}
            className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            전송
          </button>
        </div>
      </div>
    </div>
  );
};

export default LennyChatbot;
