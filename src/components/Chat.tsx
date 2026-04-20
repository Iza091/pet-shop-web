import React, { useState, useEffect, useRef } from 'react';
import { sendMessage, onNewMessage, onMessageSent, onConversationHistory, type Message } from '../services/socket';
import api from '../services/api';

interface ChatProps {
  userId: string;
  userName: string;
  onClose: () => void;
}

export const Chat: React.FC<ChatProps> = ({ userId, userName, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadConversation();

    onNewMessage((message) => {
      if (message.from._id === userId || message.to._id === userId) {
        setMessages(prev => [...prev, message]);
      }
    });

    onMessageSent((message) => {
      setMessages(prev => [...prev, message]);
    });

    onConversationHistory((history) => {
      setMessages(history);
      setLoading(false);
    });

    return () => {
      // Limpiar listeners si es necesario
    };
  }, [userId]);

  const loadConversation = async () => {
    try {
      const response = await api.get(`/chat/conversation/${userId}`);
      setMessages(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      sendMessage(userId, newMessage);
      setNewMessage('');
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="position-fixed bottom-0 end-0 m-3 shadow" style={{ width: '350px', zIndex: 1000 }}>
      <div className="card">
        <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
          <span>Chat con {userName}</span>
          <button className="btn-close btn-close-white" onClick={onClose}></button>
        </div>
        
        <div className="card-body" style={{ height: '400px', overflowY: 'auto' }}>
          {loading ? (
            <div className="text-center text-muted">Cargando...</div>
          ) : messages.length === 0 ? (
            <div className="text-center text-muted">No hay mensajes aún</div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg._id}
                className={`d-flex mb-3 ${msg.from._id === userId ? 'justify-content-start' : 'justify-content-end'}`}
              >
                <div
                  className={`p-2 rounded ${
                    msg.from._id === userId ? 'bg-light' : 'bg-primary text-white'
                  }`}
                  style={{ maxWidth: '75%' }}
                >
                  <p className="mb-0 small">{msg.content}</p>
                  <small className={`${msg.from._id === userId ? 'text-muted' : 'text-white-50'}`}>
                    {new Date(msg.createdAt).toLocaleTimeString()}
                  </small>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <form onSubmit={handleSend} className="card-footer d-flex gap-2">
          <input
            type="text"
            className="form-control"
            placeholder="Escribe un mensaje..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            Enviar
          </button>
        </form>
      </div>
    </div>
  );
};