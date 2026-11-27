import React from 'react';
import { View, Text, ActivityIndicator, Image, StyleSheet } from 'react-native';
import { COLORS } from '../theme';

interface LoadingSpinnerProps {
  message?: string;
}

export default function LoadingSpinner({ message = 'Loading...' }: LoadingSpinnerProps) {
  return (
    <View style={styles.container}>
      <View style={styles.logoWrapper}>
        <Image 
          source={require('../../assets/logo.png')} 
          style={styles.logo} 
          resizeMode="cover"
        />
      </View>
      <ActivityIndicator size="large" color={COLORS.primaryAmber} style={styles.spinner} />
      <Text style={styles.messageText}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: COLORS.primaryAmber,
    backgroundColor: COLORS.footerBg,
    padding: 2,
    overflow: 'hidden',
    marginBottom: 12,
  },
  logo: {
    width: '100%',
    height: '100%',
    borderRadius: 32,
  },
  spinner: {
    marginVertical: 8,
  },
  messageText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primaryAmber,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 4,
    textAlign: 'center',
  },
});
