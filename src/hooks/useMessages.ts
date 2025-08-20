import { useState, useEffect } from 'react';
import { Message, UserProfile, ApiResponse } from '../types';
import { MessageService } from '../services/messageService';

export const useMessages = (userId?: string) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadMessages = async () => {
    if (!userId) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const result = await MessageService.getUserMessages(userId);
      
      if (result.success && result.data) {
        setMessages(result.data);
      } else {
        setError(result.error || 'Erreur lors du chargement des messages');
      }
    } catch (err) {
      setError('Erreur lors du chargement des messages');
      console.error('Error loading messages:', err);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (
    toUserId: string,
    subject: string,
    message: string,
    fromUserProfile: UserProfile
  ) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await MessageService.sendMessage(
        fromUserProfile.id,
        toUserId,
        subject,
        message,
        fromUserProfile
      );
      
      if (result.success) {
        // Optionally reload messages to get the latest state
        await loadMessages();
        return true;
      } else {
        setError(result.error || 'Erreur lors de l\'envoi du message');
        return false;
      }
    } catch (err) {
      setError('Erreur lors de l\'envoi du message');
      console.error('Error sending message:', err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (messageId: string) => {
    try {
      const result = await MessageService.markMessageAsRead(messageId);
      
      if (result.success) {
        setMessages(prev => prev.map(msg => 
          msg.id === messageId ? { ...msg, read: true } : msg
        ));
        return true;
      } else {
        setError(result.error || 'Erreur lors du marquage');
        return false;
      }
    } catch (err) {
      setError('Erreur lors du marquage du message');
      console.error('Error marking message as read:', err);
      return false;
    }
  };

  const unreadCount = messages.filter(msg => !msg.read).length;

  useEffect(() => {
    loadMessages();
  }, [userId]);

  return {
    messages,
    loading,
    error,
    unreadCount,
    loadMessages,
    sendMessage,
    markAsRead,
    setMessages
  };
};