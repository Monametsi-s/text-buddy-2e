import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../context/ThemeContext';
import { useUser } from '../context/UserContext';

export default function HomeScreen({ navigation }) {
  const { theme } = useTheme();
  const { user } = useUser();

  const quickActions = [
    {
      id: 'random-practice',
      title: 'Quick Practice',
      description: 'Start a random scenario',
      icon: 'lightning-bolt',
      color: '#f59e0b',
      action: () => {
        // Navigate to random scenario
        navigation.navigate('Practice');
      },
    },
    {
      id: 'decode-message',
      title: 'Decode Message',
      description: 'Understand a confusing text',
      icon: 'magnify',
      color: '#6366f1',
      action: () => {
        navigation.navigate('Analyzer');
      },
    },
    {
      id: 'draft-help',
      title: 'Draft Helper',
      description: 'Get feedback on your response',
      icon: 'message-reply-text',
      color: '#8b5cf6',
      action: () => {
        navigation.navigate('Analyzer');
      },
    },
  ];

  const learningTips = [
    {
      id: 1,
      title: 'Response Timing',
      tip: 'You don\'t have to respond immediately. Most casual messages can wait 15 minutes to a few hours.',
      icon: 'clock-outline',
    },
    {
      id: 2,
      title: 'Emoji Usage',
      tip: 'Emojis add emotional context. A simple 😊 can soften a message that might seem too direct.',
      icon: 'emoticon-happy-outline',
    },
    {
      id: 3,
      title: 'Asking for Clarity',
      tip: 'It\'s perfectly okay to say "What do you mean?" when something is unclear. Most people appreciate directness.',
      icon: 'help-circle-outline',
    },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hey {user?.displayName || 'there'}! 👋</Text>
          <Text style={styles.subtitle}>Ready to practice texting?</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsGrid}>
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.id}
              style={[styles.quickActionCard, { borderLeftColor: action.color }]}
              onPress={action.action}
              activeOpacity={0.7}
            >
              <View style={[styles.iconCircle, { backgroundColor: action.color + '20' }]}>
                <Icon name={action.icon} size={28} color={action.color} />
              </View>
              <View style={styles.quickActionText}>
                <Text style={styles.quickActionTitle}>{action.title}</Text>
                <Text style={styles.quickActionDescription}>{action.description}</Text>
              </View>
              <Icon name="chevron-right" size={24} color="#9ca3af" />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Today's Tip */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Communication Tips</Text>
        {learningTips.map((tip) => (
          <View key={tip.id} style={styles.tipCard}>
            <Icon name={tip.icon} size={24} color="#6366f1" />
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>{tip.title}</Text>
              <Text style={styles.tipText}>{tip.tip}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Recent Activity Preview */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Progress</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Progress')}>
            <Text style={styles.seeAllText}>See All →</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Icon name="chat-outline" size={32} color="#6366f1" />
            <Text style={styles.statNumber}>--</Text>
            <Text style={styles.statLabel}>Conversations</Text>
          </View>
          <View style={styles.statCard}>
            <Icon name="trophy-outline" size={32} color="#f59e0b" />
            <Text style={styles.statNumber}>--</Text>
            <Text style={styles.statLabel}>Scenarios</Text>
          </View>
          <View style={styles.statCard}>
            <Icon name="chart-line" size={32} color="#10b981" />
            <Text style={styles.statNumber}>--</Text>
            <Text style={styles.statLabel}>Streak</Text>
          </View>
        </View>
      </View>

      {/* Encouragement */}
      <View style={styles.encouragementCard}>
        <Icon name="heart" size={24} color="#ec4899" />
        <Text style={styles.encouragementText}>
          Remember: There's no "perfect" way to communicate. Practice helps you find your authentic voice! 💜
        </Text>
      </View>
    </ScrollView>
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
  greeting: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
  },
  subtitle: {
    fontSize: 18,
    color: '#6b7280',
    marginTop: 4,
  },
  section: {
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    color: '#6366f1',
    fontWeight: '600',
  },
  quickActionsGrid: {
    gap: 12,
  },
  quickActionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  quickActionText: {
    flex: 1,
  },
  quickActionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  quickActionDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  tipContent: {
    flex: 1,
    marginLeft: 12,
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1e40af',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 14,
    color: '#1e40af',
    lineHeight: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  encouragementCard: {
    flexDirection: 'row',
    backgroundColor: '#fdf2f8',
    borderRadius: 12,
    padding: 16,
    margin: 20,
    marginTop: 0,
  },
  encouragementText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
    color: '#831843',
    lineHeight: 20,
  },
});
