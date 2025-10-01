import React, { createContext, useContext, useState } from 'react'
import { 
  StyleSheet, 
  Text, 
  View, 
  Switch 
} from 'react-native';

type ThemeType = 'light' | 'dark';

interface Theme {
  backgroundColor: string;
  textColor: string;
  cardColor: string;
}

interface ThemeContextType {
  theme: ThemeType;
  colors: Theme;
  toggleTheme: () => void;
}

const lightColors: Theme = {
  backgroundColor: '#f0f0f0',
  textColor: '#333333',
  cardColor: '#ffffff',
};

const darkColors: Theme = {
  backgroundColor: '#1c1c1c',
  textColor: '#f0f0f0',
  cardColor: '#333333',
};

const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  colors: lightColors,
  toggleTheme: () => {},
});

const useTheme = () => useContext(ThemeContext);

interface ThemeProviderProps {
    children: React.ReactNode;
}

function ThemeContextProvider({ children }: ThemeProviderProps) {
  const [currentTheme, setCurrentTheme] = useState<ThemeType>('light');

  const toggleTheme = () => {
    setCurrentTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const colors = currentTheme === 'light' ? lightColors : darkColors;

  const contextValue: ThemeContextType = {
    theme: currentTheme,
    colors: colors,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

function GrandchildComponent() {
  const { colors } = useTheme();

  return (
    <View style={[styles.grandchildCard, { backgroundColor: colors.cardColor }]}>
      <Text style={[styles.grandchildText, { color: colors.textColor }]}>
        Tôi là Component Cháu
      </Text>
    </View>
  );
}

function ChildComponent() {
  const { colors } = useTheme();

  return (
    <View style={styles.childContainer}>
      <Text style={[styles.childText, { color: colors.textColor }]}>
        Đây là Component Con
      </Text>
      <GrandchildComponent />
    </View>
  );
}

function RootComponent() {
  const { theme, toggleTheme, colors } = useTheme();
  
  const switchColor = theme === 'dark' ? '#007AFF' : '#ccc';

  return (
    <View style={[styles.container, { backgroundColor: colors.backgroundColor }]}>
      <View style={[styles.header, { backgroundColor: colors.cardColor, borderBottomColor: theme === 'light' ? '#e0e0e0' : '#444' }]}>
        <Text style={[styles.headerText, { color: colors.textColor }]}>
          Theme Switcher
        </Text>
        <Switch
          trackColor={{ false: '#767577', true: switchColor }}
          thumbColor={theme === 'dark' ? '#f4f3f4' : '#f4f3f4'}
          ios_backgroundColor="#3e3e3e"
          onValueChange={toggleTheme}
          value={theme === 'dark'}
        />
      </View>

      <View style={styles.contentContainer}>
        <ChildComponent />
      </View>
    </View>
  );
}

export default function Bai6() {
  return (
    <ThemeContextProvider>
        <RootComponent />
    </ThemeContextProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  
  contentContainer: {
    flex: 1,
    padding: 20,
  },
  
  childContainer: {
    marginBottom: 20,
  },
  childText: {
    fontSize: 18,
    marginBottom: 15,
  },
  
  grandchildCard: {
    padding: 20,
    borderRadius: 8,
    
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
  },
  grandchildText: {
    fontSize: 16,
    fontWeight: '600',
  },
});