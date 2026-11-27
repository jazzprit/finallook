import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../theme';

interface HeaderProps {
  onBookPress?: () => void;
}

export default function Header({ onBookPress }: HeaderProps) {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.brandRow}>
        <View style={styles.logoContainer}>
          <Image 
            source={require('../../assets/logo.png')} 
            style={styles.logoImage} 
            resizeMode="cover"
          />
        </View>
        <View>
          <Text style={styles.brandTitle}>FINAL LOOK</Text>
          <Text style={styles.brandSub}>BARBERSHOP</Text>
        </View>
      </View>

      {onBookPress && (
        <TouchableOpacity style={styles.bookButton} onPress={onBookPress} activeOpacity={0.8}>
          <Text style={styles.bookButtonText}>BOOK</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    height: 70,
    backgroundColor: COLORS.headerBg,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.cardBorder,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: COLORS.primaryAmber,
    backgroundColor: COLORS.footerBg,
    padding: 1,
    overflow: 'hidden',
  },
  logoImage: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
  },
  brandTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.textDark,
    letterSpacing: 1,
    lineHeight: 16,
  },
  brandSub: {
    fontSize: 9,
    fontWeight: '900',
    color: COLORS.primaryAmber,
    letterSpacing: 2,
    marginTop: 2,
  },
  bookButton: {
    backgroundColor: COLORS.primaryAmber,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  bookButtonText: {
    color: COLORS.textLight,
    fontWeight: '900',
    fontSize: 11,
    letterSpacing: 1,
  },
});
