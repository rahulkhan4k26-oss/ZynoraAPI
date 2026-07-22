'use client';

import React, { useState } from 'react';
import { Star, ThumbsUp, CheckCircle2, MessageSquare, Plus, Send, ShieldCheck, UserCheck } from 'lucide-react';
import { Product, Review } from '../types/ecommerce';

interface CustomerReviewsProps {
  product: Product;
  lang: 'bn' | 'en';
  onAddReview?: (productId: string, newReview: Review) => void;
}

export const CustomerReviews: React.FC<CustomerReviewsProps> = ({
  product,
  lang,
  onAddReview,
}) => {
  const [reviewsList, setReviewsList] = useState<Review[]>(product.reviews || []);
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, number>>({});
  const [votedIds, setVotedIds] = useState<Record<string, boolean>>({});

  // New Review Form state
  const [newRating, setNewRating] = useState(5);
  const [newHoverRating, setNewHoverRating] = useState(0);
  const [newName, setNewName] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newComment, setNewComment] = useState('');
  const [submitSuccessMsg, setSubmitSuccessMsg] = useState(false);

  // Ratings stats calculation
  const totalReviews = reviewsList.length;
  const averageRating =
    totalReviews > 0
      ? (reviewsList.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1)
      : product.rating.toFixed(1);

  // Distribution counts
  const starCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviewsList.forEach((r) => {
    if (r.rating >= 1 && r.rating <= 5) {
      starCounts[r.rating as keyof typeof starCounts]++;
    }
  });

  const filteredReviews =
    filterRating === 'all'
      ? reviewsList
      : reviewsList.filter((r) => r.rating === filterRating);

  const handleHelpfulClick = (id: string) => {
    if (votedIds[id]) return;
    setHelpfulVotes((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    setVotedIds((prev) => ({ ...prev, [id]: true }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newComment.trim()) return;

    const formattedDate = new Date().toLocaleDateString('bn-BD', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const newRev: Review = {
      id: `custom-rev-${Date.now()}`,
      reviewerName: newName.trim(),
      rating: newRating,
      date: formattedDate || 'আজ',
      location: newLocation.trim() || 'ঢাকা',
      commentBn: newComment.trim(),
      verifiedPurchase: true,
    };

    const updated = [newRev, ...reviewsList];
    setReviewsList(updated);
    if (onAddReview) {
      onAddReview(product.id, newRev);
    }

    setSubmitSuccessMsg(true);
    setNewName('');
    setNewLocation('');
    setNewComment('');
    setNewRating(5);
    setTimeout(() => {
      setSubmitSuccessMsg(false);
      setShowReviewForm(false);
    }, 2500);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 md:p-6 space-y-6">
      {/* Header Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
        <div>
          <h3 className="text-lg md:text-xl font-bold text-gray-900 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#FF2D2C]" />
            <span>{lang === 'bn' ? 'কাস্টমার রিভিউ ও রেটিং' : 'Customer Reviews & Feedback'}</span>
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            {lang === 'bn'
              ? 'জাইনোরা (Zynora) এর আসল ক্রেতাদের দেওয়া অভিজ্ঞতা ও মতামত'
              : 'Verified customer feedback from Zynora buyers'}
          </p>
        </div>

        <button
          onClick={() => setShowReviewForm(!showReviewForm)}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FFF0F0] text-[#FF2D2C] hover:bg-[#FF2D2C] hover:text-white text-xs font-bold rounded-xl transition shadow-xs self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{lang === 'bn' ? 'আপনার রিভিউ লিখুন' : 'Write a Review'}</span>
        </button>
      </div>

      {/* Write Review Form Collapsible */}
      {showReviewForm && (
        <form
          onSubmit={handleFormSubmit}
          className="bg-amber-50/50 border border-amber-200 p-4 md:p-5 rounded-2xl space-y-4 animate-fadeIn"
        >
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm text-gray-900">
              {lang === 'bn' ? 'নতুন কাস্টমার রিভিউ যোগ করুন' : 'Submit Product Review'}
            </h4>
            <span className="text-xs text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              {lang === 'bn' ? 'ভেরিফাইড কাস্টমার' : 'Verified Buyer'}
            </span>
          </div>

          {submitSuccessMsg ? (
            <div className="bg-emerald-100 border border-emerald-300 text-emerald-800 p-3.5 rounded-xl text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>
                {lang === 'bn'
                  ? 'ধন্যবাদ! আপনার মূল্যবান রিভিউটি সফলভাবে প্রকাশিত হয়েছে। 🎉'
                  : 'Thank you! Your product review was published successfully.'}
              </span>
            </div>
          ) : (
            <>
              {/* Star Rating Picker */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 block">
                  {lang === 'bn' ? 'আপনার রেটিং দিন *' : 'Select Rating *'}
                </label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewRating(star)}
                      onMouseEnter={() => setNewHoverRating(star)}
                      onMouseLeave={() => setNewHoverRating(0)}
                      className="p-1 focus:outline-none transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= (newHoverRating || newRating)
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-bold text-gray-700 ml-2">
                    {newRating} / 5
                  </span>
                </div>
              </div>

              {/* Name & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    {lang === 'bn' ? 'আপনার নাম *' : 'Your Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder={lang === 'bn' ? 'যেমন: সাবরিনা রহমান' : 'e.g. Sabrina Rahman'}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs bg-white focus:outline-none focus:border-[#FF2D2C]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    {lang === 'bn' ? 'এলাকা / শহর' : 'Location / City'}
                  </label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder={lang === 'bn' ? 'যেমন: মিরপুর, ঢাকা' : 'e.g. Mirpur, Dhaka'}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs bg-white focus:outline-none focus:border-[#FF2D2C]"
                  />
                </div>
              </div>

              {/* Comment Textarea */}
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  {lang === 'bn' ? 'আপনার মতামত ও অভিজ্ঞতা *' : 'Your Feedback *'}
                </label>
                <textarea
                  required
                  rows={3}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? 'পণ্যটির কাপড়ের ফিনিশিং, আরামদায়কতা এবং সায়জ সম্পর্কে বিস্তারিত মতামত লিখুন...'
                      : 'Write your honest feedback on fabric quality, comfort, and sizing...'
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs bg-white focus:outline-none focus:border-[#FF2D2C]"
                />
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowReviewForm(false)}
                  className="px-3.5 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-200 rounded-lg transition"
                >
                  {lang === 'bn' ? 'বাতিল' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#FF2D2C] hover:bg-red-600 text-white font-bold text-xs rounded-lg shadow transition flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'জমা দিন' : 'Submit Review'}</span>
                </button>
              </div>
            </>
          )}
        </form>
      )}

      {/* Ratings Summary Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-gray-50/80 p-4 md:p-5 rounded-2xl border border-gray-100">
        {/* Score Column */}
        <div className="flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:pr-4">
          <span className="text-4xl md:text-5xl font-black text-gray-900 leading-none">
            {averageRating}
          </span>
          <div className="flex items-center gap-1 my-2">
            {[1, 2, 3, 4, 5].map((st) => (
              <Star
                key={st}
                className={`w-4 h-4 ${
                  st <= Math.round(Number(averageRating))
                    ? 'text-amber-400 fill-amber-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <p className="text-xs font-semibold text-gray-600">
            {totalReviews} {lang === 'bn' ? 'টি কাস্টমার রিভিউ' : 'Customer Reviews'}
          </p>
          <p className="text-[11px] text-emerald-600 font-bold mt-1 flex items-center gap-1">
            <UserCheck className="w-3.5 h-3.5" />
            <span>৯৮% কাস্টমার রিকমেন্ড করেছেন</span>
          </p>
        </div>

        {/* Breakdown Progress Bars */}
        <div className="col-span-2 space-y-2 justify-center flex flex-col">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = starCounts[star as keyof typeof starCounts] || 0;
            const pct = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
            return (
              <div key={star} className="flex items-center gap-3 text-xs">
                <div className="flex items-center gap-1 w-12 shrink-0 font-bold text-gray-700">
                  <span>{star}</span>
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                </div>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-10 text-right text-gray-500 font-mono text-[11px]">
                  {pct}%
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setFilterRating('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition shrink-0 ${
            filterRating === 'all'
              ? 'bg-[#FF2D2C] text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {lang === 'bn' ? `সব রিভিউ (${totalReviews})` : `All (${totalReviews})`}
        </button>

        {[5, 4, 3].map((star) => {
          const count = starCounts[star as keyof typeof starCounts] || 0;
          return (
            <button
              key={star}
              onClick={() => setFilterRating(star)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition shrink-0 flex items-center gap-1 ${
                filterRating === star
                  ? 'bg-[#FF2D2C] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span>{star} ★</span>
              <span>({count})</span>
            </button>
          );
        })}
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.length === 0 ? (
          <div className="text-center py-8 bg-gray-50 rounded-xl border border-dashed border-gray-200">
            <p className="text-xs text-gray-500">
              {lang === 'bn'
                ? 'এই ক্যাটাগরিতে কোনো রিভিউ পাওয়া যায়নি।'
                : 'No reviews found for this rating filter.'}
            </p>
          </div>
        ) : (
          filteredReviews.map((rev) => {
            const addedVotes = helpfulVotes[rev.id] || 0;
            const hasVoted = votedIds[rev.id];

            return (
              <div
                key={rev.id}
                className="bg-white border border-gray-100 hover:border-gray-200 p-4 rounded-xl space-y-2.5 transition"
              >
                {/* Reviewer Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    {/* Circle Initial Avatar */}
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-rose-400 to-red-500 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs">
                      {rev.reviewerName.charAt(0)}
                    </div>

                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-bold text-sm text-gray-900 leading-tight">
                          {rev.reviewerName}
                        </h4>
                        {rev.verifiedPurchase && (
                          <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-1.5 py-0.5 rounded border border-emerald-200 flex items-center gap-0.5">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            {lang === 'bn' ? 'ভেরিফাইড ক্রেতা' : 'Verified Buyer'}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-gray-400">
                        {rev.location ? `${rev.location} • ` : ''}
                        {rev.date}
                      </p>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex items-center gap-0.5 shrink-0">
                    {[1, 2, 3, 4, 5].map((st) => (
                      <Star
                        key={st}
                        className={`w-3.5 h-3.5 ${
                          st <= rev.rating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-gray-200 fill-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Review Comment Text */}
                <p className="text-xs md:text-sm text-gray-700 leading-relaxed font-normal pl-11">
                  &ldquo;{rev.commentBn}&rdquo;
                </p>

                {/* Helpful Button */}
                <div className="pl-11 pt-1 flex items-center justify-between">
                  <button
                    onClick={() => handleHelpfulClick(rev.id)}
                    disabled={hasVoted}
                    className={`text-[11px] font-semibold flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition ${
                      hasVoted
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200 cursor-default'
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-600 border-gray-200'
                    }`}
                  >
                    <ThumbsUp className={`w-3 h-3 ${hasVoted ? 'text-emerald-600 fill-emerald-600' : ''}`} />
                    <span>
                      {hasVoted
                        ? lang === 'bn'
                          ? 'ধন্যবাদ (উপকারী)'
                          : 'Voted Helpful'
                        : lang === 'bn'
                        ? 'কাজের রিভিউ?'
                        : 'Helpful?'}
                    </span>
                    {(12 + addedVotes) > 0 && (
                      <span className="font-mono text-[10px] bg-white px-1.5 py-0.2 rounded border border-gray-200">
                        {12 + addedVotes}
                      </span>
                    )}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
