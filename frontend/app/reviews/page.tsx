'use client';

import { useState, useEffect } from 'react';

export default function ReviewsPage() {
  const [reviewsData, setReviewsData] = useState<any>({ average_rating: 5.0, total_reviews: 0, reviews: [] });
  const [showModal, setShowModal] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState('');

  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    rating: 5,
    review: '',
  });

  const loadReviews = () => {
    fetch('http://localhost:8000/api/v1/public/reviews')
      .then(res => res.json())
      .then(data => setReviewsData(data))
      .catch(() => {});
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetch('http://localhost:8000/api/v1/public/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
      .then(res => res.json())
      .then(data => {
        setSubmittedMessage(data.message || 'Thank you for your review!');
        setShowModal(false);
        setForm({ first_name: '', last_name: '', email: '', phone: '', rating: 5, review: '' });
      })
      .catch(() => setSubmittedMessage('Failed to submit review.'));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-[#D5C9B3] pb-8">
        <div>
          <span className="text-xs font-black uppercase tracking-widest text-[#C87A1E]">Verified Feedback</span>
          <h1 className="text-4xl font-black text-[#2C221E] mt-1">Customer Reviews</h1>
        </div>
        <button 
          onClick={() => setShowModal(true)} 
          className="px-6 py-3.5 bg-[#C87A1E] hover:bg-[#B36B15] text-[#F4EFE6] font-black rounded-xl shadow-lg shadow-[#C87A1E]/25 text-xs uppercase tracking-wider transition-all border-2 border-[#A15F10]"
        >
          Write a Review
        </button>
      </div>

      {submittedMessage && (
        <div className="bg-[#E2D4BF] border-2 border-[#C87A1E] text-[#7A4508] p-5 rounded-2xl text-xs font-bold shadow-sm">
          {submittedMessage}
        </div>
      )}

      {/* Overall Score Badge */}
      <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl shadow-[#D5C9B3]/40">
        <div className="flex items-center gap-6">
          <div className="text-5xl font-black text-[#C87A1E]">{reviewsData.average_rating}</div>
          <div>
            <div className="text-[#C87A1E] text-lg font-black">★ ★ ★ ★ ★</div>
            <p className="text-[#5C4D44] text-xs font-bold mt-1">Based on {reviewsData.total_reviews} verified customer reviews</p>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviewsData.reviews.map((r: any) => (
          <div key={r.id} className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 space-y-4 shadow-lg shadow-[#D5C9B3]/40">
            <div className="flex items-center justify-between">
              <div className="text-[#C87A1E] font-black text-sm">
                {'★'.repeat(r.rating)}
              </div>
              <span className="text-[10px] text-[#7A6B60] font-mono font-bold">
                {new Date(r.created_at).toLocaleDateString()}
              </span>
            </div>

            <p className="text-[#4A3B32] text-sm italic font-medium leading-relaxed">"{r.review}"</p>

            <div className="border-t border-[#D5C9B3] pt-3 flex items-center justify-between">
              <p className="text-xs font-black text-[#2C221E]">{r.customer?.full_name || 'Customer'}</p>
              {r.master && <p className="text-[11px] font-bold text-[#C87A1E]">Barber: {r.master.full_name}</p>}
            </div>
          </div>
        ))}
      </div>

      {/* Submit Review Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1613]/50 backdrop-blur-xs">
          <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-[#D5C9B3] pb-4">
              <h2 className="text-lg font-black text-[#2C221E]">Leave a Barber Review</h2>
              <button onClick={() => setShowModal(false)} className="text-[#7A6B60] hover:text-[#2C221E] text-2xl font-black">&times;</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-[#2C221E] mb-1">First Name *</label>
                  <input type="text" required value={form.first_name} onChange={e => setForm({...form, first_name: e.target.value})} className="w-full bg-[#F4EFE6] border-2 border-[#CFC3B0] rounded-xl px-3 py-2 text-sm text-[#2C221E] focus:border-[#C87A1E] font-bold" />
                </div>
                <div>
                  <label className="block text-xs font-black text-[#2C221E] mb-1">Last Name *</label>
                  <input type="text" required value={form.last_name} onChange={e => setForm({...form, last_name: e.target.value})} className="w-full bg-[#F4EFE6] border-2 border-[#CFC3B0] rounded-xl px-3 py-2 text-sm text-[#2C221E] focus:border-[#C87A1E] font-bold" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-[#2C221E] mb-1">Email *</label>
                <input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full bg-[#F4EFE6] border-2 border-[#CFC3B0] rounded-xl px-3 py-2 text-sm text-[#2C221E] focus:border-[#C87A1E] font-bold" />
              </div>

              <div>
                <label className="block text-xs font-black text-[#2C221E] mb-1">Star Rating (1 - 5)</label>
                <select value={form.rating} onChange={e => setForm({...form, rating: parseInt(e.target.value)})} className="w-full bg-[#F4EFE6] border-2 border-[#CFC3B0] rounded-xl px-3 py-2 text-sm text-[#2C221E] focus:border-[#C87A1E] font-bold">
                  <option value={5}>5 Stars - Excellent</option>
                  <option value={4}>4 Stars - Great</option>
                  <option value={3}>3 Stars - Good</option>
                  <option value={2}>2 Stars - Fair</option>
                  <option value={1}>1 Star - Poor</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-black text-[#2C221E] mb-1">Your Review *</label>
                <textarea required rows={4} value={form.review} onChange={e => setForm({...form, review: e.target.value})} placeholder="Tell us about your experience..." className="w-full bg-[#F4EFE6] border-2 border-[#CFC3B0] rounded-xl p-3 text-sm text-[#2C221E] focus:border-[#C87A1E] font-bold"></textarea>
              </div>

              <div className="flex justify-end gap-3 border-t border-[#D5C9B3] pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-[#E2D4BF] text-[#2C221E] rounded-xl text-sm font-black border border-[#C5B39B]">Cancel</button>
                <button type="submit" className="px-6 py-2.5 bg-[#C87A1E] hover:bg-[#B36B15] text-[#F4EFE6] font-black rounded-xl text-xs uppercase tracking-wider shadow-md">Submit Review</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
