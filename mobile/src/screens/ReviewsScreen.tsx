import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Modal, 
  ActivityIndicator 
} from 'react-native';
import { COLORS } from '../theme';
import { fetchReviews, submitCustomerReview } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

export default function ReviewsScreen() {
  const [reviewsData, setReviewsData] = useState<any>({ average_rating: 5.0, total_reviews: 0, reviews: [] });
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    rating: 5,
    review: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const loadReviewsData = () => {
    fetchReviews()
      .then(data => {
        setReviewsData(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    loadReviewsData();
  }, []);

  const handleSubmitReview = () => {
    if (!form.first_name || !form.last_name || !form.email || !form.review) {
      setErrorMsg('Please complete all required review fields (*).');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    submitCustomerReview(form)
      .then(data => {
        setSubmitting(false);
        setSuccessMsg(data.message || 'Thank you for your review!');
        setShowModal(false);
        setForm({ first_name: '', last_name: '', email: '', phone: '', rating: 5, review: '' });
        loadReviewsData();
      })
      .catch(() => {
        setSubmitting(false);
        setErrorMsg('Failed to submit review.');
      });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingSpinner message="Loading Verified Customer Feedback..." />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.headerTitleBox}>
        <Text style={styles.headerSub}>VERIFIED FEEDBACK</Text>
        <Text style={styles.headerTitle}>Customer Reviews</Text>
      </View>

      <TouchableOpacity 
        style={styles.writeReviewBtn}
        onPress={() => setShowModal(true)}
        activeOpacity={0.85}
      >
        <Text style={styles.writeReviewBtnText}>WRITE A REVIEW ⭐</Text>
      </TouchableOpacity>

      {successMsg ? (
        <View style={styles.successBox}>
          <Text style={styles.successText}>✓ {successMsg}</Text>
        </View>
      ) : null}

      {/* Overall Score Badge */}
      <View style={styles.scoreBadgeCard}>
        <Text style={styles.scoreNumber}>{reviewsData.average_rating}</Text>
        <View>
          <Text style={styles.starsText}>★ ★ ★ ★ ★</Text>
          <Text style={styles.scoreSub}>Based on {reviewsData.total_reviews} customer reviews</Text>
        </View>
      </View>

      {/* Reviews List */}
      <View style={styles.reviewsList}>
        {reviewsData.reviews.map((r: any) => (
          <View key={r.id} style={styles.reviewCard}>
            <View style={styles.reviewHeaderRow}>
              <Text style={styles.starsText}>{'★'.repeat(r.rating)}</Text>
              <Text style={styles.dateText}>{new Date(r.created_at).toLocaleDateString()}</Text>
            </View>

            <Text style={styles.reviewQuote}>"{r.review}"</Text>

            <View style={styles.reviewFooterRow}>
              <Text style={styles.authorName}>{r.customer?.full_name || 'Customer'}</Text>
              {r.master && <Text style={styles.barberTag}>Barber: {r.master.full_name}</Text>}
            </View>
          </View>
        ))}
      </View>

      {/* Leave a Review Modal Form */}
      <Modal visible={showModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Leave a Barber Review</Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text style={styles.closeModalText}>✕</Text>
              </TouchableOpacity>
            </View>

            {errorMsg ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>⚠️ {errorMsg}</Text>
              </View>
            ) : null}

            <Text style={styles.inputLabel}>First Name *</Text>
            <TextInput 
              style={styles.input}
              value={form.first_name}
              onChangeText={t => setForm({...form, first_name: t})}
              placeholder="John"
              placeholderTextColor={COLORS.textMuted}
            />

            <Text style={styles.inputLabel}>Last Name *</Text>
            <TextInput 
              style={styles.input}
              value={form.last_name}
              onChangeText={t => setForm({...form, last_name: t})}
              placeholder="Smith"
              placeholderTextColor={COLORS.textMuted}
            />

            <Text style={styles.inputLabel}>Email Address *</Text>
            <TextInput 
              style={styles.input}
              value={form.email}
              onChangeText={t => setForm({...form, email: t})}
              placeholder="john@example.com"
              keyboardType="email-address"
              placeholderTextColor={COLORS.textMuted}
            />

            <Text style={styles.inputLabel}>Your Review *</Text>
            <TextInput 
              style={[styles.input, { height: 80 }]}
              value={form.review}
              onChangeText={t => setForm({...form, review: t})}
              placeholder="Tell us about your experience..."
              multiline
              placeholderTextColor={COLORS.textMuted}
            />

            <View style={styles.modalBtnRow}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowModal(false)}>
                <Text style={styles.cancelBtnText}>CANCEL</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.submitReviewBtn, submitting && styles.disabledBtn]} 
                onPress={handleSubmitReview}
                disabled={submitting}
              >
                {submitting ? (
                  <ActivityIndicator color={COLORS.textLight} size="small" />
                ) : (
                  <Text style={styles.submitReviewBtnText}>SUBMIT REVIEW</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    gap: 14,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleBox: {
    alignItems: 'center',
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
  writeReviewBtn: {
    backgroundColor: COLORS.primaryAmber,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  writeReviewBtnText: {
    color: COLORS.textLight,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
  },
  successBox: {
    backgroundColor: COLORS.chipBg,
    borderWidth: 1,
    borderColor: COLORS.primaryAmber,
    borderRadius: 12,
    padding: 12,
  },
  successText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.textDark,
  },
  scoreBadgeCard: {
    backgroundColor: COLORS.cardBg,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  scoreNumber: {
    fontSize: 36,
    fontWeight: '900',
    color: COLORS.primaryAmber,
  },
  starsText: {
    color: COLORS.primaryAmber,
    fontSize: 13,
    fontWeight: '900',
  },
  scoreSub: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textMuted,
    marginTop: 2,
  },
  reviewsList: {
    gap: 12,
  },
  reviewCard: {
    backgroundColor: COLORS.cardBg,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderRadius: 18,
    padding: 14,
  },
  reviewHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  dateText: {
    fontSize: 10,
    color: COLORS.textMuted,
    fontWeight: '700',
  },
  reviewQuote: {
    fontSize: 12,
    fontStyle: 'italic',
    color: COLORS.textDark,
    lineHeight: 18,
    marginBottom: 10,
  },
  reviewFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorder,
    paddingTop: 8,
  },
  authorName: {
    fontSize: 11,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  barberTag: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.primaryAmber,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(28, 22, 19, 0.5)',
    justifyContent: 'center',
    padding: 16,
  },
  modalCard: {
    backgroundColor: COLORS.cardBg,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderRadius: 20,
    padding: 18,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  closeModalText: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.textMuted,
  },
  errorBox: {
    backgroundColor: COLORS.errorBg,
    borderWidth: 1,
    borderColor: COLORS.errorText,
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  errorText: {
    fontSize: 11,
    color: COLORS.errorText,
    fontWeight: '800',
  },
  inputLabel: {
    fontSize: 10,
    fontWeight: '900',
    color: COLORS.textDark,
    textTransform: 'uppercase',
    marginBottom: 4,
    marginTop: 6,
  },
  input: {
    backgroundColor: COLORS.inputBg,
    borderWidth: 2,
    borderColor: COLORS.inputBorder,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: COLORS.chipBg,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.chipBorder,
  },
  cancelBtnText: {
    color: COLORS.textDark,
    fontSize: 11,
    fontWeight: '900',
  },
  submitReviewBtn: {
    flex: 1.5,
    backgroundColor: COLORS.primaryAmber,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  submitReviewBtnText: {
    color: COLORS.textLight,
    fontSize: 11,
    fontWeight: '900',
  },
  disabledBtn: {
    opacity: 0.5,
  },
});
