import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  Image, 
  TouchableOpacity, 
  StyleSheet, 
  Dimensions 
} from 'react-native';
import { COLORS } from '../theme';
import { fetchMasters, fetchServices, fetchReviews } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: 1,
    image: require('../../assets/slider-1.jpg'),
    badge: '✨ PRECISION CRAFTSMANSHIP',
    title: 'Master Fades & Hair Styling',
    description: 'Bespoke haircuts and razor fades by Vancouver master barbers.',
  },
  {
    id: 2,
    image: require('../../assets/slider-2.jpg'),
    badge: '💈 LUXURY GROOMING EXPERIENCE',
    title: 'Classic Hot Towel Shaves',
    description: 'Traditional straight razor shaves with rich essential oil lather.',
  },
  {
    id: 3,
    image: require('../../assets/slider-3.jpg'),
    badge: '👑 BESPOKE BEARD SCULPTING',
    title: 'Beard Trims & Styling',
    description: 'Keep your beard sharp and well-groomed with scissor line-up.',
  },
];

export default function HomeScreen({ navigation }: any) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [masters, setMasters] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Auto-advance slider
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    Promise.all([fetchMasters(), fetchServices(), fetchReviews()])
      .then(([mastersData, servicesData, reviewsData]) => {
        setMasters(mastersData);
        setServices(servicesData);
        setReviews(reviewsData.reviews || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingSpinner message="Loading Barber Experience..." />
      </View>
    );
  }

  const slide = SLIDES[currentSlide];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 1. Hero Image Slider */}
      <View style={styles.sliderContainer}>
        <Image source={slide.image} style={styles.sliderImage} resizeMode="cover" />
        <View style={styles.sliderOverlay} />

        <View style={styles.sliderContent}>
          <View style={styles.badgeContainer}>
            <Text style={styles.badgeText}>{slide.badge}</Text>
          </View>
          <Text style={styles.sliderTitle}>{slide.title}</Text>
          <Text style={styles.sliderDesc}>{slide.description}</Text>

          <TouchableOpacity 
            style={styles.heroBookBtn} 
            onPress={() => navigation.navigate('Book')}
            activeOpacity={0.85}
          >
            <Text style={styles.heroBookBtnText}>BOOK APPOINTMENT NOW ➔</Text>
          </TouchableOpacity>
        </View>

        {/* Slide Indicator Dots */}
        <View style={styles.dotsContainer}>
          {SLIDES.map((_, idx) => (
            <TouchableOpacity 
              key={idx} 
              onPress={() => setCurrentSlide(idx)}
              style={[
                styles.dot, 
                idx === currentSlide ? styles.activeDot : styles.inactiveDot
              ]} 
            />
          ))}
        </View>
      </View>

      <View style={styles.divider} />

      {/* 2. Quick Action Grid */}
      <View style={styles.sectionPadding}>
        <View style={styles.quickGrid}>
          <TouchableOpacity 
            style={styles.quickCard} 
            onPress={() => navigation.navigate('Book')}
            activeOpacity={0.8}
          >
            <Text style={styles.quickIcon}>🗓️</Text>
            <Text style={styles.quickTitle}>Book Online</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.quickCard} 
            onPress={() => navigation.navigate('Barbers')}
            activeOpacity={0.8}
          >
            <Text style={styles.quickIcon}>✂️</Text>
            <Text style={styles.quickTitle}>Our Barbers</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.quickCard} 
            onPress={() => navigation.navigate('Services')}
            activeOpacity={0.8}
          >
            <Text style={styles.quickIcon}>💈</Text>
            <Text style={styles.quickTitle}>Services</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.quickCard} 
            onPress={() => navigation.navigate('Contact')}
            activeOpacity={0.8}
          >
            <Text style={styles.quickIcon}>📍</Text>
            <Text style={styles.quickTitle}>Contact Us</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.divider} />

      {/* 3. Barber Showcase (Horizontal Scroll) */}
      <View style={styles.sectionPadding}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionSub}>THE CRAFTSMEN</Text>
          <Text style={styles.sectionTitle}>Meet Our Master Barbers</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.barbersHorizontal}>
          {masters.map((m: any) => (
            <View key={m.id} style={styles.barberCard}>
              <View style={[styles.avatarCircle, { overflow: 'hidden' }]}>
                {m.photo ? (
                  <Image source={{ uri: m.photo }} style={{ width: '100%', height: '100%', borderRadius: 32 }} resizeMode="cover" />
                ) : (
                  <Text style={{ fontSize: 28 }}>👤</Text>
                )}
              </View>
              <Text style={styles.barberName}>{m.full_name}</Text>
              <Text style={styles.barberExp}>{m.master_profile?.experience_years || 5}+ Years Experience</Text>
              <Text style={styles.barberBio} numberOfLines={2}>"{m.master_profile?.bio}"</Text>

              <TouchableOpacity 
                style={styles.barberBookBtn} 
                onPress={() => navigation.navigate('Book', { master_id: m.id })}
                activeOpacity={0.8}
              >
                <Text style={styles.barberBookBtnText}>BOOK WITH {m.first_name?.toUpperCase()}</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={styles.divider} />

      {/* 4. Services Showcase */}
      <View style={styles.sectionPadding}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionSub}>OUR EXPERTISE</Text>
          <Text style={styles.sectionTitle}>Services & Pricing</Text>
        </View>

        <View style={styles.servicesGrid}>
          {services.map((s: any) => (
            <View key={s.id} style={styles.serviceCard}>
              <View style={styles.serviceHeaderRow}>
                <View style={styles.durationChip}>
                  <Text style={styles.durationText}>{s.duration_minutes} Mins</Text>
                </View>
                <Text style={styles.servicePrice}>${parseFloat(s.price).toFixed(2)}</Text>
              </View>

              <Text style={styles.serviceTitle}>{s.name}</Text>
              <Text style={styles.serviceDesc} numberOfLines={3}>{s.description}</Text>

              <TouchableOpacity 
                style={styles.serviceBookBtn}
                onPress={() => navigation.navigate('Book', { service_id: s.id })}
                activeOpacity={0.8}
              >
                <Text style={styles.serviceBookBtnText}>BOOK THIS SERVICE</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.divider} />

      {/* 5. Client Testimonials */}
      <View style={styles.sectionPadding}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionSub}>VERIFIED FEEDBACK</Text>
          <Text style={styles.sectionTitle}>Client Reviews</Text>
        </View>

        {reviews.slice(0, 3).map((r: any) => (
          <View key={r.id} style={styles.reviewCard}>
            <Text style={styles.starsText}>★ ★ ★ ★ ★</Text>
            <Text style={styles.reviewText}>"{r.review}"</Text>
            <Text style={styles.reviewAuthor}>- {r.customer?.full_name || 'Verified Customer'}</Text>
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
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sliderContainer: {
    height: 340,
    position: 'relative',
    justifyContent: 'center',
  },
  sliderImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  sliderOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(28, 22, 19, 0.65)',
  },
  sliderContent: {
    paddingHorizontal: 20,
    alignItems: 'center',
    zIndex: 10,
  },
  badgeContainer: {
    backgroundColor: 'rgba(200, 122, 30, 0.25)',
    borderWidth: 1,
    borderColor: COLORS.primaryAmber,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 10,
  },
  badgeText: {
    color: COLORS.textLight,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  sliderTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.textLight,
    textAlign: 'center',
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  sliderDesc: {
    fontSize: 12,
    color: COLORS.cardBorder,
    textAlign: 'center',
    marginBottom: 16,
    paddingHorizontal: 10,
    fontWeight: '500',
  },
  heroBookBtn: {
    backgroundColor: COLORS.primaryAmber,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.primaryBorder,
  },
  heroBookBtnText: {
    color: COLORS.textLight,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
  },
  dotsContainer: {
    position: 'absolute',
    bottom: 12,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  activeDot: {
    width: 24,
    backgroundColor: COLORS.primaryAmber,
  },
  inactiveDot: {
    width: 8,
    backgroundColor: 'rgba(244, 239, 230, 0.4)',
  },
  divider: {
    height: 2,
    backgroundColor: COLORS.cardBorder,
    marginHorizontal: 16,
  },
  sectionPadding: {
    padding: 16,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between',
  },
  quickCard: {
    width: (width - 44) / 2,
    backgroundColor: COLORS.cardBg,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  quickTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  sectionHeader: {
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionSub: {
    fontSize: 10,
    fontWeight: '900',
    color: COLORS.primaryAmber,
    letterSpacing: 2,
    marginBottom: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  barbersHorizontal: {
    gap: 14,
  },
  barberCard: {
    width: 220,
    backgroundColor: COLORS.cardBg,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.chipBg,
    borderWidth: 2,
    borderColor: COLORS.primaryAmber,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  avatarInitial: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.primaryAmber,
  },
  barberName: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  barberExp: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.primaryAmber,
    marginTop: 2,
    marginBottom: 6,
  },
  barberBio: {
    fontSize: 11,
    fontStyle: 'italic',
    color: COLORS.textMuted,
    textAlign: 'center',
    marginBottom: 12,
  },
  barberBookBtn: {
    backgroundColor: COLORS.primaryAmber,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  barberBookBtnText: {
    color: COLORS.textLight,
    fontSize: 10,
    fontWeight: '900',
  },
  servicesGrid: {
    gap: 12,
  },
  serviceCard: {
    backgroundColor: COLORS.cardBg,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderRadius: 20,
    padding: 16,
  },
  serviceHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  durationChip: {
    backgroundColor: COLORS.chipBg,
    borderWidth: 1,
    borderColor: COLORS.chipBorder,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  durationText: {
    fontSize: 10,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  servicePrice: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.primaryAmber,
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.textDark,
    marginBottom: 4,
  },
  serviceDesc: {
    fontSize: 11,
    color: COLORS.textMuted,
    lineHeight: 16,
    marginBottom: 12,
  },
  serviceBookBtn: {
    backgroundColor: COLORS.textDark,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  serviceBookBtnText: {
    color: COLORS.textLight,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
  reviewCard: {
    backgroundColor: COLORS.cardBg,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
  },
  starsText: {
    color: COLORS.primaryAmber,
    fontSize: 12,
    fontWeight: '900',
    marginBottom: 4,
  },
  reviewText: {
    fontSize: 12,
    fontStyle: 'italic',
    color: COLORS.textDark,
    lineHeight: 18,
    marginBottom: 6,
  },
  reviewAuthor: {
    fontSize: 11,
    fontWeight: '900',
    color: COLORS.textMuted,
    textAlign: 'right',
  },
});
