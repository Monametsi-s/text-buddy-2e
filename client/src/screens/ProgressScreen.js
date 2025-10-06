import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../context/ThemeContext';

export default function ProgressScreen() {
  const { theme } = useTheme();

  const skillAreas = [
    { name: 'Tone Matching', level: 3, maxLevel: 5, icon: 'emoticon-happy-outline', color: '#6366f1' },
    { name: 'Response Timing', level: 4, maxLevel: 5, icon: 'clock-outline', color: '#8b5cf6' },
    { name: 'Boundary Setting', level: 2, maxLevel: 5, icon: 'shield-check-outline', color: '#ec4899' },
    { name: 'Small Talk', level: 2, maxLevel: 5, icon: 'chat-outline', color: '#10b981' },
    { name: 'Reading Context', level: 3, maxLevel: 5, icon: 'book-open-outline', color: '#f59e0b' },
  ];

  const achievements = [
    { id: 1, title: 'First Conversation', description: 'Completed your first practice chat', icon: 'star', earned: true },
    { id: 2, title: '5 Day Streak', description: 'Practiced 5 days in a row', icon: 'fire', earned: false },
    { id: 3, title: 'Scenario Master', description: 'Tried all scenario types', icon: 'trophy', earned: false },
    { id: 4, title: 'Brave Communicator', description: 'Used the analyzer 10 times', icon: 'shield', earned: true },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Progress</Text>
        <Text style={styles.headerSubtitle}>Track your communication growth</Text>
      </View>

      {/* Overall Stats */}
      <View style={styles.section}>
        <View style={styles.overallStatsCard}>
          <View style={styles.mainStat}>
            <Text style={styles.mainStatNumber}>0</Text>
            <Text style={styles.mainStatLabel}>Total Conversations</Text>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.miniStat}>
              <Icon name="calendar-check" size={20} color="#6366f1" />
              <Text style={styles.miniStatNumber}>0</Text>
              <Text style={styles.miniStatLabel}>This Week</Text>
            </View>
            <View style={styles.miniStat}>
              <Icon name="star" size={20} color="#f59e0b" />
              <Text style={styles.miniStatNumber}>0</Text>
              <Text style={styles.miniStatLabel}>Avg Rating</Text>
            </View>
            <View style={styles.miniStat}>
              <Icon name="fire" size={20} color="#ef4444" />
              <Text style={styles.miniStatNumber}>0</Text>
              <Text style={styles.miniStatLabel}>Day Streak</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Skill Progress */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Skill Development</Text>
        {skillAreas.map((skill, index) => (
          <View key={index} style={styles.skillCard}>
            <View style={styles.skillHeader}>
              <View style={styles.skillInfo}>
                <Icon name={skill.icon} size={24} color={skill.color} />
                <Text style={styles.skillName}>{skill.name}</Text>
              </View>
              <Text style={styles.skillLevel}>
                Level {skill.level}/{skill.maxLevel}
              </Text>
            </View>
            <View style={styles.progressBarContainer}>
              <View
                style={[
                  styles.progressBarFill,
                  {
                    width: `${(skill.level / skill.maxLevel) * 100}%`,
                    backgroundColor: skill.color,
                  },
                ]}
              />
            </View>
          </View>
        ))}
      </View>

      {/* Achievements */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Achievements</Text>
        <View style={styles.achievementsGrid}>
          {achievements.map((achievement) => (
            <View
              key={achievement.id}
              style={[
                styles.achievementCard,
                !achievement.earned && styles.achievementCardLocked,
              ]}
            >
              <Icon
                name={achievement.icon}
                size={32}
                color={achievement.earned ? '#f59e0b' : '#cbd5e1'}
              />
              <Text
                style={[
                  styles.achievementTitle,
                  !achievement.earned && styles.achievementTextLocked,
                ]}
              >
                {achievement.title}
              </Text>
              <Text
                style={[
                  styles.achievementDescription,
                  !achievement.earned && styles.achievementTextLocked,
                ]}
              >
                {achievement.description}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Insights */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Insights</Text>
        <View style={styles.insightCard}>
          <Icon name="lightbulb-on-outline" size={24} color="#6366f1" />
          <View style={styles.insightContent}>
            <Text style={styles.insightText}>
              You've been practicing consistently! Keep up the great work.
              Consider trying a harder difficulty level to challenge yourself.
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.motivationCard}>
        <Text style={styles.motivationText}>
          "Every conversation is practice. Every practice builds confidence." 💪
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
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  overallStatsCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  mainStat: {
    alignItems: 'center',
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  mainStatNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  mainStatLabel: {
    fontSize: 16,
    color: '#6b7280',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  miniStat: {
    alignItems: 'center',
  },
  miniStatNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 4,
  },
  miniStatLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  skillCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  skillHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  skillInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  skillName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 12,
  },
  skillLevel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  achievementCard: {
    width: '48%',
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
  achievementCardLocked: {
    opacity: 0.5,
  },
  achievementTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginTop: 8,
    textAlign: 'center',
  },
  achievementDescription: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
    textAlign: 'center',
  },
  achievementTextLocked: {
    color: '#9ca3af',
  },
  insightCard: {
    flexDirection: 'row',
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 16,
  },
  insightContent: {
    flex: 1,
    marginLeft: 12,
  },
  insightText: {
    fontSize: 14,
    color: '#1e40af',
    lineHeight: 20,
  },
  motivationCard: {
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    padding: 20,
    margin: 20,
    marginTop: 0,
  },
  motivationText: {
    fontSize: 16,
    color: '#78350f',
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 24,
  },
});
