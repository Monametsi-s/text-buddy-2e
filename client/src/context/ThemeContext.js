import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

const themes = {
  light: {
    name: 'light',
    background: '#ffffff',
    surface: '#f9fafb',
    primary: '#6366f1',
    secondary: '#8b5cf6',
    text: '#111827',
    textSecondary: '#6b7280',
    border: '#e5e7eb',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
  },
  dark: {
    name: 'dark',
    background: '#111827',
    surface: '#1f2937',
    primary: '#818cf8',
    secondary: '#a78bfa',
    text: '#f9fafb',
    textSecondary: '#9ca3af',
    border: '#374151',
    success: '#34d399',
    warning: '#fbbf24',
    error: '#f87171',
  },
  highContrast: {
    name: 'highContrast',
    background: '#000000',
    surface: '#1a1a1a',
    primary: '#ffffff',
    secondary: '#ffff00',
    text: '#ffffff',
    textSecondary: '#cccccc',
    border: '#ffffff',
    success: '#00ff00',
    warning: '#ffff00',
    error: '#ff0000',
  },
  warm: {
    name: 'warm',
    background: '#fef3f2',
    surface: '#fff5f3',
    primary: '#f97316',
    secondary: '#fb923c',
    text: '#1c1917',
    textSecondary: '#78716c',
    border: '#fecdd3',
    success: '#22c55e',
    warning: '#eab308',
    error: '#dc2626',
  },
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('light');
  const [fontSize, setFontSize] = useState('medium'); // small, medium, large
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    loadThemePreferences();
  }, []);

  const loadThemePreferences = async () => {
    try {
      const storedTheme = await AsyncStorage.getItem('theme');
      const storedFontSize = await AsyncStorage.getItem('fontSize');
      const storedMotion = await AsyncStorage.getItem('reducedMotion');

      if (storedTheme) setCurrentTheme(storedTheme);
      if (storedFontSize) setFontSize(storedFontSize);
      if (storedMotion) setReducedMotion(storedMotion === 'true');
    } catch (error) {
      console.error('Failed to load theme preferences:', error);
    }
  };

  const changeTheme = async (themeName) => {
    try {
      await AsyncStorage.setItem('theme', themeName);
      setCurrentTheme(themeName);
    } catch (error) {
      console.error('Failed to save theme:', error);
    }
  };

  const changeFontSize = async (size) => {
    try {
      await AsyncStorage.setItem('fontSize', size);
      setFontSize(size);
    } catch (error) {
      console.error('Failed to save font size:', error);
    }
  };

  const toggleReducedMotion = async () => {
    try {
      const newValue = !reducedMotion;
      await AsyncStorage.setItem('reducedMotion', String(newValue));
      setReducedMotion(newValue);
    } catch (error) {
      console.error('Failed to save motion preference:', error);
    }
  };

  const value = {
    theme: themes[currentTheme],
    themeName: currentTheme,
    changeTheme,
    availableThemes: Object.keys(themes),
    fontSize,
    changeFontSize,
    reducedMotion,
    toggleReducedMotion,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
