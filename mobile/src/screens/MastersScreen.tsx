import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { COLORS } from '../theme';
import { fetchMasters } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

export default function MastersScreen({ navigation }: any) {
  const [masters, setMasters] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMasters()
      .then(data => {
        setMasters(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingSpinner message="Loading Master Craftsmen..." />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.headerTitleBox}>
        <Text style={styles.headerSub}>MASTER CRAFTSMEN</Text>
        <Text style={styles.headerTitle}>Our Master Barbers</Text>
      </View>

      <View style={styles.cardsList}>
        {masters.map((m: any) => {
          const services = m.assigned_services || [];

          return (
            <View key={m.id} style={styles.masterCard}>
              <View style={styles.avatarCircle}>
                {m.photo ? (
                  <Image source={{ uri: m.photo }} style={styles.avatarImage} resizeMode="cover" />
                ) : (
                  <Text style={{ fontSize: 32 }}>👤</Text>
                )}
              </View>

              <Text style={styles.masterName}>{m.full_name}</Text>
              <Text style={styles.masterExp}>{m.master_profile?.experience_years || 5}+ Years Experience</Text>

              {m.master_profile?.bio && (
                <Text style={styles.masterBio}>"{m.master_profile.bio}"</Text>
              )}

              <View style={styles.servicesDivider} />

              <Text style={styles.servicesHeader}>Services Offered ({services.length})</Text>

              <View style={styles.servicesChipsRow}>
                {services.map((s: any) => (
                  <View key={s.id} style={styles.serviceChip}>
                    <Text style={styles.serviceChipName}>{s.name}</Text>
                    <Text style={styles.serviceChipPrice}>${s.price}</Text>
                  </View>
                ))}
              </View>

              <TouchableOpacity 
                style={styles.bookBtn}
                onPress={() => navigation.navigate('Book', { master_id: m.id })}
                activeOpacity={0.85}
              >
                <Text style={styles.bookBtnText}>BOOK WITH {m.first_name?.toUpperCase()}</Text>
              </TouchableOpacity>
            </View>
          );
        })}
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
  masterCard: {
    backgroundColor: COLORS.cardBg,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderRadius: 20,
    padding: 18,
    alignItems: 'center',
  },
  avatarCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.chipBg,
    borderWidth: 2,
    borderColor: COLORS.primaryAmber,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: 10,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 36,
  },
  avatarInitial: {
    fontSize: 30,
    fontWeight: '900',
    color: COLORS.primaryAmber,
  },
  masterName: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  masterExp: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primaryAmber,
    marginTop: 2,
    marginBottom: 6,
  },
  masterBio: {
    fontSize: 11,
    fontStyle: 'italic',
    color: COLORS.textMuted,
    textAlign: 'center',
    marginBottom: 12,
  },
  servicesDivider: {
    height: 1,
    backgroundColor: COLORS.cardBorder,
    width: '100%',
    marginVertical: 10,
  },
  servicesHeader: {
    fontSize: 11,
    fontWeight: '900',
    color: COLORS.textDark,
    textTransform: 'uppercase',
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  servicesChipsRow: {
    width: '100%',
    gap: 6,
    marginBottom: 16,
  },
  serviceChip: {
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  serviceChipName: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  serviceChipPrice: {
    fontSize: 11,
    fontWeight: '900',
    color: COLORS.primaryAmber,
  },
  bookBtn: {
    backgroundColor: COLORS.primaryAmber,
    paddingVertical: 12,
    borderRadius: 12,
    width: '100%',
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
