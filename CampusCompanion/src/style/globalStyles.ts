// Global styles and theme configuration
import { StyleSheet, Platform, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const colors = {
  primary: '#2C3E50',
  secondary: '#3498DB',
  accent: '#E74C3C',
  background: '#F5F6FA',
  surface: '#FFFFFF',
  text: '#2C3E50',
  textLight: '#7F8C8D',
  border: '#BDC3C7',
  success: '#27AE60',
  warning: '#F39C12',
  error: '#E74C3C',
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  // Dynamic style using Platform.select for platform-specific styling
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    ...Platform.select({
      ios: {
        shadowColor: colors.text,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  title: {
    fontSize: width < 380 ? 20 : 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: width < 380 ? 14 : 16,
    color: colors.textLight,
    marginBottom: 16,
  },
  text: {
    fontSize: width < 380 ? 12 : 14,
    color: colors.text,
  },
  heading: {
    fontSize: width < 380 ? 18 : 20,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 12,
  },
  screenContainer: {
    flex: 1,
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  flexWrap: {
    flexWrap: 'wrap',
  },
  // Responsive spacing
  marginVertical: {
    marginVertical: 8,
  },
  marginHorizontal: {
    marginHorizontal: 16,
  },
  paddingVertical: {
    paddingVertical: 12,
  },
});

// Dynamic styles that can be modified based on theme or selection
export const dynamicStyles = (isSelected: boolean) => StyleSheet.create({
  selectedItem: {
    backgroundColor: isSelected ? colors.secondary + '20' : colors.surface,
    borderLeftWidth: isSelected ? 4 : 0,
    borderLeftColor: colors.secondary,
  },
});