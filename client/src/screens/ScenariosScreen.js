import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../context/ThemeContext';
import api from '../services/api';

export default function ScenariosScreen({ navigation }) {
  const { theme } = useTheme();
  const [scenarios, setScenarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedPersona, setSelectedPersona] = useState('all');

  useEffect(() => {
    fetchScenarios();
  }, [selectedDifficulty, selectedPersona]);

  const fetchScenarios = async () => {
    try {
      setLoading(true);
      const params = {};
      if (selectedDifficulty !== 'all') params.difficulty = selectedDifficulty;
      if (selectedPersona !== 'all') params.personaType = selectedPersona;

      const response = await api.get('/scenarios', { params });
      setScenarios(response.data.scenarios);
    } catch (error) {
      console.error('Failed to fetch scenarios:', error);
    } finally {
      setLoading(false);
    }
  };

  const startScenario = (scenario) => {
    navigation.navigate('Chat', {
      scenario,
      personaType: scenario.personaType,
      difficulty: scenario.difficulty
    });
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return '#10b981';
      case 'medium': return '#f59e0b';
      case 'hard': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getPersonaIcon = (personaType) => {
    switch (personaType) {
      case 'casual_friend': return 'account';
      case 'close_friend': return 'account-heart';
      case 'work_colleague': return 'briefcase';
      case 'romantic_interest': return 'heart';
      default: return 'account';
    }
  };

  const renderScenario = (scenario) => (
    <TouchableOpacity
      key={scenario.id}
      style={styles.scenarioCard}
      onPress={() => startScenario(scenario)}
      activeOpacity={0.7}
    >
      <View style={styles.scenarioHeader}>
        <Icon
          name={getPersonaIcon(scenario.personaType)}
          size={32}
          color="#6366f1"
        />
        <View
          style={[
            styles.difficultyBadge,
            { backgroundColor: getDifficultyColor(scenario.difficulty) }
          ]}
        >
          <Text style={styles.difficultyText}>
            {scenario.difficulty.toUpperCase()}
          </Text>
        </View>
      </View>

      <Text style={styles.scenarioTitle}>{scenario.title}</Text>
      <Text style={styles.scenarioDescription}>{scenario.description}</Text>

      <View style={styles.learningGoals}>
        <Text style={styles.learningGoalsTitle}>You'll practice:</Text>
        {scenario.learningGoals.slice(0, 2).map((goal, index) => (
          <View key={index} style={styles.goalItem}>
            <Icon name="check-circle" size={16} color="#10b981" />
            <Text style={styles.goalText}>{goal}</Text>
          </View>
        ))}
      </View>

      <View style={styles.startButton}>
        <Text style={styles.startButtonText}>Start Practice</Text>
        <Icon name="arrow-right" size={20} color="#6366f1" />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Practice Scenarios</Text>
        <Text style={styles.headerSubtitle}>
          Choose a situation to practice texting
        </Text>
      </View>

      {/* Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filtersContainer}
        contentContainerStyle={styles.filtersContent}
      >
        <Text style={styles.filterLabel}>Difficulty:</Text>
        {['all', 'easy', 'medium', 'hard'].map(level => (
          <TouchableOpacity
            key={level}
            style={[
              styles.filterChip,
              selectedDifficulty === level && styles.filterChipActive
            ]}
            onPress={() => setSelectedDifficulty(level)}
          >
            <Text
              style={[
                styles.filterChipText,
                selectedDifficulty === level && styles.filterChipTextActive
              ]}
            >
              {level === 'all' ? 'All' : level.charAt(0).toUpperCase() + level.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}

        <Text style={[styles.filterLabel, { marginLeft: 16 }]}>Person:</Text>
        {['all', 'casual_friend', 'close_friend', 'work_colleague', 'romantic_interest'].map(persona => (
          <TouchableOpacity
            key={persona}
            style={[
              styles.filterChip,
              selectedPersona === persona && styles.filterChipActive
            ]}
            onPress={() => setSelectedPersona(persona)}
          >
            <Text
              style={[
                styles.filterChipText,
                selectedPersona === persona && styles.filterChipTextActive
              ]}
            >
              {persona === 'all' ? 'All' : persona.replace('_', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Scenarios List */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#6366f1" />
        </View>
      ) : (
        <ScrollView
          style={styles.scenariosList}
          contentContainerStyle={styles.scenariosContent}
        >
          {scenarios.length > 0 ? (
            scenarios.map(renderScenario)
          ) : (
            <View style={styles.emptyState}>
              <Icon name="information-outline" size={64} color="#cbd5e1" />
              <Text style={styles.emptyText}>No scenarios match your filters</Text>
            </View>
          )}
        </ScrollView>
      )}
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
  filtersContainer: {
    maxHeight: 60,
  },
  filtersContent: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: 'center',
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
    marginRight: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: '#6366f1',
  },
  filterChipText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  filterChipTextActive: {
    color: '#fff',
  },
  scenariosList: {
    flex: 1,
  },
  scenariosContent: {
    padding: 20,
  },
  scenarioCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  scenarioHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  scenarioTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  scenarioDescription: {
    fontSize: 15,
    color: '#6b7280',
    lineHeight: 22,
    marginBottom: 16,
  },
  learningGoals: {
    marginBottom: 16,
  },
  learningGoalsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  goalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  goalText: {
    fontSize: 14,
    color: '#6b7280',
    marginLeft: 8,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    marginTop: 8,
  },
  startButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6366f1',
    marginRight: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: '#9ca3af',
    marginTop: 16,
  },
});
