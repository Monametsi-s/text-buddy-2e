import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../context/ThemeContext';
import { useUser } from '../context/UserContext';
import api from '../services/api';

export default function ChatScreen({ route, navigation }) {
  const { scenario, personaType = 'casual_friend', difficulty = 'medium' } = route.params || {};
  const { theme } = useTheme();
  const { user } = useUser();

  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [conversationId, setConversationId] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [showGuidance, setShowGuidance] = useState(true);
  const [guidanceForMessage, setGuidanceForMessage] = useState(null);

  const scrollViewRef = useRef();

  useEffect(() => {
    initializeConversation();
  }, []);

  const initializeConversation = async () => {
    try {
      // Create conversation
      const response = await api.post('/conversations', {
        userId: user.id,
        scenarioId: scenario?.id,
        personaType,
        difficultyLevel: difficulty
      });

      setConversationId(response.data.id);

      // Add initial AI message if scenario has starter
      if (scenario?.starterMessage) {
        const aiMessage = {
          id: Date.now(),
          sender: 'ai',
          content: scenario.starterMessage,
          timestamp: new Date(),
        };
        setMessages([aiMessage]);

        // Save to backend
        await api.post(`/conversations/${response.data.id}/messages`, {
          sender: 'ai',
          content: scenario.starterMessage
        });
      }
    } catch (error) {
      console.error('Failed to initialize conversation:', error);
    }
  };

  const handleSend = async () => {
    if (!inputText.trim() || !conversationId) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      content: inputText.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      // Save user message
      await api.post(`/conversations/${conversationId}/messages`, {
        sender: 'user',
        content: userMessage.content
      });

      // Get AI response
      const response = await api.post('/ai/chat', {
        userId: user.id,
        conversationId,
        userMessage: userMessage.content,
        personaType,
        difficultyLevel: difficulty,
        userProfile: {
          interests: user.interests,
          communicationStyle: user.communicationStyle
        }
      });

      const aiMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        content: response.data.response,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);

      // Save AI message
      await api.post(`/conversations/${conversationId}/messages`, {
        sender: 'ai',
        content: aiMessage.content
      });

    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setIsTyping(false);
    }
  };

  const analyzeMessage = async (message) => {
    try {
      const response = await api.post('/ai/analyze', {
        message: message.content,
        context: messages.slice(-3).map(m => m.content).join('\n')
      });

      setGuidanceForMessage({
        messageId: message.id,
        analysis: response.data.analysis
      });
    } catch (error) {
      console.error('Failed to analyze message:', error);
    }
  };

  const renderMessage = (message) => {
    const isUser = message.sender === 'user';
    const showAnalysis = guidanceForMessage?.messageId === message.id;

    return (
      <View key={message.id} style={styles.messageWrapper}>
        <View
          style={[
            styles.messageBubble,
            isUser ? styles.userBubble : styles.aiBubble,
          ]}
        >
          <Text style={[
            styles.messageText,
            isUser ? styles.userText : styles.aiText
          ]}>
            {message.content}
          </Text>

          {!isUser && showGuidance && (
            <TouchableOpacity
              style={styles.analyzeButton}
              onPress={() => analyzeMessage(message)}
            >
              <Icon name="help-circle-outline" size={20} color="#6366f1" />
              <Text style={styles.analyzeText}>Explain</Text>
            </TouchableOpacity>
          )}
        </View>

        {showAnalysis && (
          <View style={styles.guidanceBox}>
            <Text style={styles.guidanceText}>{guidanceForMessage.analysis}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      {/* Scenario Info Header */}
      {scenario && (
        <View style={styles.scenarioHeader}>
          <Text style={styles.scenarioTitle}>{scenario.title}</Text>
          <Text style={styles.scenarioDifficulty}>
            {difficulty.toUpperCase()} • {personaType.replace('_', ' ').toUpperCase()}
          </Text>
        </View>
      )}

      {/* Messages */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
      >
        {messages.map(renderMessage)}

        {isTyping && (
          <View style={[styles.messageBubble, styles.aiBubble]}>
            <ActivityIndicator color="#6366f1" />
          </View>
        )}
      </ScrollView>

      {/* Input Area */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type your message..."
          placeholderTextColor="#9ca3af"
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
          onPress={handleSend}
          disabled={!inputText.trim() || isTyping}
        >
          <Icon name="send" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity
          style={styles.quickActionButton}
          onPress={() => setShowGuidance(!showGuidance)}
        >
          <Icon
            name={showGuidance ? 'lightbulb' : 'lightbulb-outline'}
            size={20}
            color="#6366f1"
          />
          <Text style={styles.quickActionText}>
            {showGuidance ? 'Hide' : 'Show'} Guidance
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scenarioHeader: {
    padding: 12,
    backgroundColor: '#f3f4f6',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  scenarioTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  scenarioDifficulty: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
  },
  messageWrapper: {
    marginBottom: 16,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#6366f1',
  },
  aiBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#f3f4f6',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userText: {
    color: '#fff',
  },
  aiText: {
    color: '#111827',
  },
  analyzeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  analyzeText: {
    marginLeft: 4,
    color: '#6366f1',
    fontSize: 14,
    fontWeight: '500',
  },
  guidanceBox: {
    marginTop: 8,
    padding: 12,
    backgroundColor: '#eff6ff',
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#6366f1',
  },
  guidanceText: {
    fontSize: 14,
    color: '#1e40af',
    lineHeight: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 8,
    maxHeight: 100,
    fontSize: 16,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#6366f1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#cbd5e1',
  },
  quickActions: {
    flexDirection: 'row',
    padding: 8,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  quickActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#eff6ff',
  },
  quickActionText: {
    marginLeft: 4,
    color: '#6366f1',
    fontSize: 13,
    fontWeight: '500',
  },
});
