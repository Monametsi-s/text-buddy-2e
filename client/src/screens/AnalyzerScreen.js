import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../context/ThemeContext';
import api from '../services/api';

export default function AnalyzerScreen() {
  const { theme } = useTheme();
  const [mode, setMode] = useState('analyze'); // 'analyze' or 'draft'

  // Analyze mode
  const [messageToAnalyze, setMessageToAnalyze] = useState('');
  const [context, setContext] = useState('');
  const [analysis, setAnalysis] = useState(null);

  // Draft mode
  const [originalMessage, setOriginalMessage] = useState('');
  const [draftResponse, setDraftResponse] = useState('');
  const [relationship, setRelationship] = useState('friend');
  const [feedback, setFeedback] = useState(null);

  const [loading, setLoading] = useState(false);

  const analyzeMessage = async () => {
    if (!messageToAnalyze.trim()) {
      Alert.alert('Error', 'Please enter a message to analyze');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/ai/analyze', {
        message: messageToAnalyze,
        context: context || undefined
      });

      setAnalysis(response.data.analysis);
    } catch (error) {
      console.error('Analysis error:', error);
      Alert.alert('Error', 'Failed to analyze message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getDraftFeedback = async () => {
    if (!originalMessage.trim() || !draftResponse.trim()) {
      Alert.alert('Error', 'Please enter both the original message and your draft response');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/ai/feedback', {
        originalMessage,
        draftResponse,
        relationship
      });

      setFeedback(response.data.feedback);
    } catch (error) {
      console.error('Feedback error:', error);
      Alert.alert('Error', 'Failed to get feedback. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const clearAnalyze = () => {
    setMessageToAnalyze('');
    setContext('');
    setAnalysis(null);
  };

  const clearDraft = () => {
    setOriginalMessage('');
    setDraftResponse('');
    setFeedback(null);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Message Helper</Text>
        <Text style={styles.headerSubtitle}>
          Understand messages or get feedback on your responses
        </Text>
      </View>

      {/* Mode Selector */}
      <View style={styles.modeSelector}>
        <TouchableOpacity
          style={[styles.modeButton, mode === 'analyze' && styles.modeButtonActive]}
          onPress={() => setMode('analyze')}
        >
          <Icon
            name="magnify"
            size={20}
            color={mode === 'analyze' ? '#fff' : '#6366f1'}
          />
          <Text style={[
            styles.modeButtonText,
            mode === 'analyze' && styles.modeButtonTextActive
          ]}>
            Decode Message
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.modeButton, mode === 'draft' && styles.modeButtonActive]}
          onPress={() => setMode('draft')}
        >
          <Icon
            name="message-reply-text"
            size={20}
            color={mode === 'draft' ? '#fff' : '#6366f1'}
          />
          <Text style={[
            styles.modeButtonText,
            mode === 'draft' && styles.modeButtonTextActive
          ]}>
            Draft Helper
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {mode === 'analyze' ? (
          // ANALYZE MODE
          <View>
            <View style={styles.infoBox}>
              <Icon name="information" size={20} color="#6366f1" />
              <Text style={styles.infoText}>
                Paste a message you received and get help understanding its tone,
                intent, and how to respond.
              </Text>
            </View>

            <Text style={styles.label}>Message to Decode</Text>
            <TextInput
              style={styles.textArea}
              value={messageToAnalyze}
              onChangeText={setMessageToAnalyze}
              placeholder="Paste the message you want to understand..."
              placeholderTextColor="#9ca3af"
              multiline
              numberOfLines={4}
              maxLength={500}
            />

            <Text style={styles.label}>Context (Optional)</Text>
            <TextInput
              style={styles.textInput}
              value={context}
              onChangeText={setContext}
              placeholder="Any relevant background info..."
              placeholderTextColor="#9ca3af"
              multiline
              maxLength={200}
            />

            <TouchableOpacity
              style={[styles.actionButton, loading && styles.actionButtonDisabled]}
              onPress={analyzeMessage}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <>
                  <Icon name="magnify" size={20} color="#fff" />
                  <Text style={styles.actionButtonText}>Analyze Message</Text>
                </>
              )}
            </TouchableOpacity>

            {analysis && (
              <View style={styles.resultBox}>
                <View style={styles.resultHeader}>
                  <Text style={styles.resultTitle}>Analysis</Text>
                  <TouchableOpacity onPress={clearAnalyze}>
                    <Icon name="close" size={24} color="#6b7280" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.resultText}>{analysis}</Text>
              </View>
            )}
          </View>
        ) : (
          // DRAFT MODE
          <View>
            <View style={styles.infoBox}>
              <Icon name="information" size={20} color="#6366f1" />
              <Text style={styles.infoText}>
                Get helpful feedback on a message you're drafting before you send it.
              </Text>
            </View>

            <Text style={styles.label}>Original Message</Text>
            <TextInput
              style={styles.textArea}
              value={originalMessage}
              onChangeText={setOriginalMessage}
              placeholder="The message you received..."
              placeholderTextColor="#9ca3af"
              multiline
              numberOfLines={3}
              maxLength={500}
            />

            <Text style={styles.label}>Your Draft Response</Text>
            <TextInput
              style={styles.textArea}
              value={draftResponse}
              onChangeText={setDraftResponse}
              placeholder="What you're thinking of saying..."
              placeholderTextColor="#9ca3af"
              multiline
              numberOfLines={4}
              maxLength={500}
            />

            <Text style={styles.label}>Relationship</Text>
            <View style={styles.relationshipSelector}>
              {['friend', 'close friend', 'colleague', 'romantic interest'].map(rel => (
                <TouchableOpacity
                  key={rel}
                  style={[
                    styles.relationshipChip,
                    relationship === rel && styles.relationshipChipActive
                  ]}
                  onPress={() => setRelationship(rel)}
                >
                  <Text style={[
                    styles.relationshipChipText,
                    relationship === rel && styles.relationshipChipTextActive
                  ]}>
                    {rel.charAt(0).toUpperCase() + rel.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={[styles.actionButton, loading && styles.actionButtonDisabled]}
              onPress={getDraftFeedback}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <>
                  <Icon name="check-circle" size={20} color="#fff" />
                  <Text style={styles.actionButtonText}>Get Feedback</Text>
                </>
              )}
            </TouchableOpacity>

            {feedback && (
              <View style={styles.resultBox}>
                <View style={styles.resultHeader}>
                  <Text style={styles.resultTitle}>Feedback</Text>
                  <TouchableOpacity onPress={clearDraft}>
                    <Icon name="close" size={24} color="#6b7280" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.resultText}>{feedback}</Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 60,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginTop: 4,
  },
  modeSelector: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  modeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#eff6ff',
    marginHorizontal: 4,
  },
  modeButtonActive: {
    backgroundColor: '#6366f1',
  },
  modeButtonText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#6366f1',
  },
  modeButtonTextActive: {
    color: '#fff',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#eff6ff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  infoText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: '#1e40af',
    lineHeight: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
    marginTop: 12,
  },
  textInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: '#111827',
  },
  textArea: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: '#111827',
    minHeight: 100,
    textAlignVertical: 'top',
  },
  relationshipSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  relationshipChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    marginRight: 8,
    marginBottom: 8,
  },
  relationshipChipActive: {
    backgroundColor: '#6366f1',
  },
  relationshipChipText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  relationshipChipTextActive: {
    color: '#fff',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6366f1',
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 24,
  },
  actionButtonDisabled: {
    backgroundColor: '#cbd5e1',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  resultBox: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  resultText: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 22,
  },
});
