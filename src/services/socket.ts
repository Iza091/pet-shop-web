import io, { Socket } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL;

let socket: Socket | null = null;

export interface Message {
  _id: string;
  from: { _id: string; name: string; email: string };
  to: { _id: string; name: string; email: string };
  content: string;
  read: boolean;
  createdAt: string;
}

export const connectSocket = (token: string) => {
  socket = io(SOCKET_URL, {
    auth: { token },
    transports: ['websocket'],
  });

  socket.on('connect', () => {
    console.log('Conectado al chat');
  });

  return socket;
};

export const getSocket = () => socket;
export const disconnectSocket = () => socket?.disconnect();

// Eventos de chat
export const sendMessage = (to: string, content: string) => {
  socket?.emit('send_message', { to, content });
};

export const getConversation = (withUserId: string) => {
  socket?.emit('get_conversation', { withUserId });
};

export const markAsRead = (messageId: string) => {
  socket?.emit('mark_read', { messageId });
};

// Listeners
export const onNewMessage = (callback: (message: Message) => void) => {
  socket?.on('new_message', callback);
};

export const onMessageSent = (callback: (message: Message) => void) => {
  socket?.on('message_sent', callback);
};

export const onConversationHistory = (callback: (messages: Message[]) => void) => {
  socket?.on('conversation_history', callback);
};

export const onUnreadCount = (callback: (count: number) => void) => {
  socket?.on('unread_count', callback);
};

export const removeListeners = () => {
  socket?.off('new_message');
  socket?.off('message_sent');
  socket?.off('conversation_history');
  socket?.off('unread_count');
};