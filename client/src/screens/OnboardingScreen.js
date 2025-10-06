import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function OnboardingScreen({ navigation }) {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState({
    displayName: '',
    communicationStyle: '',
    interests: [],
    communicationGoals: [],
  });

  const communicationStyles = [
    { id: 'direct', label: 'Direct & Literal', icon: 'arrow-right' },
    { id: 'thoughtful', label: 'Thoughtful & Careful', icon: 'thought-bubble' },
    { id: 'enthusiastic', label: 'Enthusiastic & Expressive', icon: 'emoticon-excited' },
    { id: 'reserved', label: 'Reserved & Brief', icon: 'comment-text-outline' },
  ];

  const interestSuggestions = [
    'Science', 'Technology', 'Art', 'Music', 'Gaming',
    'Reading', 'Nature', 'History', 'Math', 'Animals',
  ];

  const goalOptions = [
    { id: 'understanding', label: 'Understanding social cues', icon: 'lightbulb-outline' },
    { id: 'confidence', label: 'Building confidence', icon: 'shield-check' },
    { id: 'friendships', label: 'Making friends', icon: 'account-group' },
    { id: 'relationships', label: 'Dating & relationships', icon: 'heart' },
    { id: 'professional', label: 'Professional communication', icon: 'briefcase' },
  ];

  const toggleInterest = (interest) => {
    setProfile(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const toggleGoal = (goal) => {
    setProfile(prev => ({
      ...prev,
      communicationGoals: prev.communicationGoals.includes(goal)
        ? prev.communicationGoals.filter(g => g !== goal)
        : [...prev.communicationGoals, goal]
    }));
  };

  const handleComplete = () => {
    // In a real app, you'd save this to the backend
    navigation.replace('Main');
  };

  const steps = [
    // Step 0: Welcome
    <View key="welcome" style={styles.stepContainer}>
      <Icon name="hand-wave" size={64} color="#6366f1" />
      <Text style={styles.stepTitle}>Welcome to TextBuddy!</Text>
      <Text style={styles.stepDescription}>
        Your safe space to practice texting and build communication confidence.
        This app is designed specifically for twice-exceptional (2e) individuals
        who are both gifted and autistic.
      </Text>
      <View style={styles.featureList}>
        <View style={styles.featureItem}>
          <Icon name="check-circle" size={20} color="#10b981" />
          <Text style={styles.featureText}>Practice with AI companions</Text>
        </View>
        <View style={styles.featureItem}>
          <Icon name="check-circle" size={20} color="#10b981" />
          <Text style={styles.featureText}>Understand social cues</Text>
        </View>
        <View style={styles.featureItem}>
          <Icon name="check-circle" size={20} color="#10b981" />
          <Text style={styles.featureText}>Get real-time feedback</Text>
        </View>
        <View style={styles.featureItem}>
          <Icon name="check-circle" size={20} color="#10b981" />
          <Text style={styles.featureText}>No judgment, just learning</Text>
        </View>
      </View>
    </View>,

    // Step 1: Name
    <View key="name" style={styles.stepContainer}>
      <Icon name="account-circle" size={64} color="#6366f1" />
      <Text style={styles.stepTitle}>What should we call you?</Text>
      <Text style={styles.stepDescription}>
        Choose a name you're comfortable with. This is just for you.
      </Text>
      <TextInput
        style={styles.input}
        value={profile.displayName}
        onChangeText={(text) => setProfile({ ...profile, displayName: text })}
        placeholder="Your name"
        placeholderTextColor="#9ca3af"
        maxLength={50}
      />
    </View>,

    // Step 2: Communication Style
    <View key="style" style={styles.stepContainer}>
      <Icon name="message-text" size={64} color="#6366f1" />
      <Text style={styles.stepTitle}>How would you describe your communication?</Text>
      <Text style={styles.stepDescription}>
        There's no right answer. This helps us personalize your experience.
      </Text>
      <View style={styles.optionsGrid}>
        {communicationStyles.map((style) => (
          <TouchableOpacity
            key={style.id}
            style={[
              styles.optionCard,
              profile.communicationStyle === style.id && styles.optionCardActive
            ]}
            onPress={() => setProfile({ ...profile, communicationStyle: style.label })}
          >
            <Icon
              name={style.icon}
              size={32}
              color={profile.communicationStyle === style.id ? '#6366f1' : '#6b7280'}
            />
            <Text
              style={[
                styles.optionText,
                profile.communicationStyle === style.id && styles.optionTextActive
              ]}
            >
              {style.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>,

    // Step 3: Interests
    <View key="interests" style={styles.stepContainer}>
      <Icon name="heart" size={64} color="#ec4899" />
      <Text style={styles.stepTitle}>What are you interested in?</Text>
      <Text style={styles.stepDescription}>
        Select topics you enjoy. AI companions can chat about these with you!
      </Text>
      <View style={styles.chipContainer}>
        {interestSuggestions.map((interest) => (
          <TouchableOpacity
            key={interest}
            style={[
              styles.chip,
              profile.interests.includes(interest) && styles.chipActive
            ]}
            onPress={() => toggleInterest(interest)}
          >
            <Text
              style={[
                styles.chipText,
                profile.interests.includes(interest) && styles.chipTextActive
              ]}
            >
              {interest}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>,

    // Step 4: Goals
    <View key="goals" style={styles.stepContainer}>
      <Icon name="target" size={64} color="#f59e0b" />
      <Text style={styles.stepTitle}>What do you want to work on?</Text>
      <Text style={styles.stepDescription}>
        Choose your communication goals. You can change these anytime.
      </Text>
      <View style={styles.goalsList}>
        {goalOptions.map((goal) => (
          <TouchableOpacity
            key={goal.id}
            style={[
              styles.goalCard,
              profile.communicationGoals.includes(goal.id) && styles.goalCardActive
            ]}
            onPress={() => toggleGoal(goal.id)}
          >
            <Icon
              name={goal.icon}
              size={28}
              color={profile.communicationGoals.includes(goal.id) ? '#6366f1' : '#6b7280'}
            />
            <Text
              style={[
                styles.goalText,
                profile.communicationGoals.includes(goal.id) && styles.goalTextActive
              ]}
            >
              {goal.label}
            </Text>
            {profile.communicationGoals.includes(goal.id) && (
              <Icon name="check-circle" size={20} color="#6366f1" />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>,
  ];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          {steps.map((_, index) => (
            <View
              key={index}
              style={[
                styles.progressDot,
                index <= step && styles.progressDotActive
              ]}
            />
          ))}
        </View>

        {steps[step]}
      </ScrollView>

      {/* Navigation Buttons */}
      <View style={styles.buttonContainer}>
        {step > 0 && (
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setStep(step - 1)}
          >
            <Icon name="arrow-left" size={20} color="#6366f1" />
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.nextButton, step === 0 && styles.nextButtonFull]}
          onPress={() => {
            if (step === steps.length - 1) {
              handleComplete();
            } else {
              setStep(step + 1);
            }
          }}
        >
          <Text style={styles.nextButtonText}>
            {step === steps.length - 1 ? "Let's Start!" : 'Next'}
          </Text>
          <Icon name="arrow-right" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 100,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 32,
    gap: 8,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#e5e7eb',
  },
  progressDotActive: {
    backgroundColor: '#6366f1',
    width: 24,
  },
  stepContainer: {
    alignItems: 'center',
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginTop: 24,
    marginBottom: 12,
  },
  stepDescription: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  input: {
    width: '100%',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#111827',
  },
  featureList: {
    width: '100%',
    marginTop: 24,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#374151',
  },
  optionsGrid: {
    width: '100%',
    gap: 12,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    backgroundColor: '#f9fafb',
  },
  optionCardActive: {
    borderColor: '#6366f1',
    backgroundColor: '#eff6ff',
  },
  optionText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  optionTextActive: {
    color: '#6366f1',
    fontWeight: '600',
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    width: '100%',
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    borderWidth: 2,
    borderColor: '#f3f4f6',
  },
  chipActive: {
    backgroundColor: '#eff6ff',
    borderColor: '#6366f1',
  },
  chipText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  chipTextActive: {
    color: '#6366f1',
    fontWeight: '600',
  },
  goalsList: {
    width: '100%',
    gap: 12,
  },
  goalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    backgroundColor: '#f9fafb',
  },
  goalCardActive: {
    borderColor: '#6366f1',
    backgroundColor: '#eff6ff',
  },
  goalText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  goalTextActive: {
    color: '#6366f1',
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    gap: 12,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#6366f1',
  },
  backButtonText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#6366f1',
  },
  nextButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: '#6366f1',
  },
  nextButtonFull: {
    flex: 1,
  },
  nextButtonText: {
    marginRight: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
