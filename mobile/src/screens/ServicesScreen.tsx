import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../theme';
import { fetchServices } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

export default function ServicesScreen({ navigation }: any) {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices()
      .then(data => {
        setServices(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingSpinner message="Loading Services Catalog..." />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.headerTitleBox}>
        <Text style={styles.headerSub}>OUR OFFERINGS</Text>
        <Text style={styles.headerTitle}>Barber Services & Pricing</Text>
      </View>

      <View style={styles.cardsList}>
        {services.map((s: any) => (
          <View key={s.id} style={styles.serviceCard}>
            <View style={styles.headerRow}>
              <View style={styles.durationChip}>
                <Text style={styles.durationText}>{s.duration_minutes} Mins</Text>
              </View>
              <Text style={styles.servicePrice}>${parseFloat(s.price).toFixed(2)}</Text>
            </View>

            <Text style={styles.serviceTitle}>{s.name}</Text>
            <Text style={styles.serviceDesc}>{s.description}</Text>

            <TouchableOpacity 
              style={styles.bookBtn}
              onPress={() => navigation.navigate('Book', { service_id: s.id })}
              activeOpacity={0.85}
            >
              <Text style={styles.bookBtnText}>BOOK THIS SERVICE ➔</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  contentContainer: {
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleBox: {
    alignItems: 'center',
    marginBottom: 20,
  },
  headerSub: {
    fontSize: 10,
    fontWeight: '900',
    color: COLORS.primaryAmber,
    letterSpacing: 2,
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  cardsList: {
    gap: 16,
  },
  serviceCard: {
    backgroundColor: COLORS.cardBg,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderRadius: 20,
    padding: 18,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  durationChip: {
    backgroundColor: COLORS.chipBg,
    borderWidth: 1,
    borderColor: COLORS.chipBorder,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  durationText: {
    fontSize: 10,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  servicePrice: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.primaryAmber,
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.textDark,
    marginBottom: 6,
  },
  serviceDesc: {
    fontSize: 12,
    color: COLORS.textMuted,
    lineHeight: 18,
    marginBottom: 16,
  },
  bookBtn: {
    backgroundColor: COLORS.primaryAmber,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  bookBtnText: {
    color: COLORS.textLight,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
});
