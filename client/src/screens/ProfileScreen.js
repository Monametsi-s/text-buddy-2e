import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Switch,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../context/ThemeContext';
import { useUser } from '../context/UserContext';

export default function ProfileScreen() {
  const { theme, themeName, changeTheme, availableThemes, reducedMotion, toggleReducedMotion } = useTheme();
  const { user, logout } = useUser();

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const themeOptions = [
    { id: 'light', name: 'Light', icon: 'white-balance-sunny' },
    { id: 'dark', name: 'Dark', icon: 'weather-night' },
    { id: 'highContrast', name: 'High Contrast', icon: 'contrast-box' },
    { id: 'warm', name: 'Warm', icon: 'fire' },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile & Settings</Text>
      </View>

      {/* User Info */}
      <View style={styles.section}>
        <View style={styles.profileCard}>
          <View style={styles.avatarCircle}>
            <Icon name="account" size={48} color="#6366f1" />
          </View>
          <Text style={styles.displayName}>{user?.displayName || 'User'}</Text>
          <Text style={styles.email}>{user?.email || 'user@example.com'}</Text>
        </View>
      </View>

      {/* Communication Preferences */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Communication Style</Text>
        <View style={styles.card}>
          <View style={styles.preferenceItem}>
            <Icon name="message-text-outline" size={24} color="#6366f1" />
            <View style={styles.preferenceText}>
              <Text style={styles.preferenceLabel}>Your Style</Text>
              <Text style={styles.preferenceValue}>
                {user?.communicationStyle || 'Direct and honest'}
              </Text>
            </View>
          </View>

          <View style={styles.preferenceItem}>
            <Icon name="heart-outline" size={24} color="#ec4899" />
            <View style={styles.preferenceText}>
              <Text style={styles.preferenceLabel}>Interests</Text>
              <Text style={styles.preferenceValue}>
                {user?.interests?.join(', ') || 'Not set'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Accessibility */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Accessibility</Text>

        <View style={styles.card}>
          <Text style={styles.cardSubtitle}>Theme</Text>
          <View style={styles.themeGrid}>
            {themeOptions.map((themeOption) => (
              <TouchableOpacity
                key={themeOption.id}
                style={[
                  styles.themeOption,
                  themeName === themeOption.id && styles.themeOptionActive,
                ]}
                onPress={() => changeTheme(themeOption.id)}
              >
                <Icon
                  name={themeOption.icon}
                  size={24}
                  color={themeName === themeOption.id ? '#6366f1' : '#6b7280'}
                />
                <Text
                  style={[
                    styles.themeOptionText,
                    themeName === themeOption.id && styles.themeOptionTextActive,
                  ]}
                >
                  {themeOption.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Icon name="motion-pause-outline" size={24} color="#6b7280" />
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>Reduced Motion</Text>
                <Text style={styles.settingDescription}>
                  Minimize animations and transitions
                </Text>
              </View>
            </View>
            <Switch
              value={reducedMotion}
              onValueChange={toggleReducedMotion}
              trackColor={{ false: '#e5e7eb', true: '#c7d2fe' }}
              thumbColor={reducedMotion ? '#6366f1' : '#f3f4f6'}
            />
          </View>
        </View>
      </View>

      {/* App Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App Settings</Text>

        <View style={styles.card}>
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Icon name="bell-outline" size={24} color="#6b7280" />
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>Notifications</Text>
                <Text style={styles.settingDescription}>
                  Practice reminders and tips
                </Text>
              </View>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#e5e7eb', true: '#c7d2fe' }}
              thumbColor={notificationsEnabled ? '#6366f1' : '#f3f4f6'}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.card}>
          <View style={styles.menuItem}>
            <Icon name="help-circle-outline" size={24} color="#6b7280" />
            <Text style={styles.menuItemText}>Help & Support</Text>
            <Icon name="chevron-right" size={24} color="#9ca3af" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <View style={styles.menuItem}>
            <Icon name="information-outline" size={24} color="#6b7280" />
            <Text style={styles.menuItemText}>About TextBuddy</Text>
            <Icon name="chevron-right" size={24} color="#9ca3af" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <View style={styles.menuItem}>
            <Icon name="shield-check-outline" size={24} color="#6b7280" />
            <Text style={styles.menuItemText}>Privacy & Security</Text>
            <Icon name="chevron-right" size={24} color="#9ca3af" />
          </View>
        </TouchableOpacity>
      </View>

      {/* Logout */}
      <View style={styles.section}>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={logout}
        >
          <Icon name="logout" size={20} color="#ef4444" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.versionInfo}>
        <Text style={styles.versionText}>TextBuddy v1.0.0</Text>
        <Text style={styles.versionText}>Made with 💜 for 2e individuals</Text>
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
  section: {
    padding: 20,
    paddingTop: 0,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  profileCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  avatarCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  displayName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  email: {
    fontSize: 16,
    color: '#6b7280',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 12,
  },
  preferenceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  preferenceText: {
    flex: 1,
    marginLeft: 12,
  },
  preferenceLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  preferenceValue: {
    fontSize: 16,
    color: '#111827',
    marginTop: 2,
  },
  themeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  themeOption: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    backgroundColor: '#f9fafb',
  },
  themeOptionActive: {
    borderColor: '#6366f1',
    backgroundColor: '#eff6ff',
  },
  themeOptionText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
  },
  themeOptionTextActive: {
    color: '#6366f1',
    fontWeight: '600',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    flex: 1,
    marginLeft: 12,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  settingDescription: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#111827',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  logoutText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#ef4444',
  },
  versionInfo: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  versionText: {
    fontSize: 13,
    color: '#9ca3af',
    marginTop: 4,
  },
});
