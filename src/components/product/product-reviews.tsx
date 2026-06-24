'use client';

import React, { useState } from 'react';
import { Star, ThumbsUp, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Review } from '@/lib/types';
import { getProductReviews } from '@/lib/data/products';
import { formatDate, cn } from '@/lib/utils';

interface ProductReviewsProps {
  productId: string;
  rating: number;
  reviewCount: number;
}

export function ProductReviews({ productId, rating, reviewCount }: ProductReviewsProps) {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [visibleReviews, setVisibleReviews] = useState(3);
  const reviews = getProductReviews(productId);

  const ratingDistribution = [
    { stars: 5, percentage: 65 },
    { stars: 4, percentage: 20 },
    { stars: 3, percentage: 10 },
    { stars: 2, percentage: 3 },
    { stars: 1, percentage: 2 },
  ];

  return (
    <div className="space-y-8">
      {/* Rating Summary */}
      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col items-center justify-center rounded-lg border p-6">
          <div className="text-5xl font-bold">{rating}</div>
          <div className="mt-2 flex items-center gap-1">
            {[1, 2, 3, 4, 5].map(star => (
              <Star
                key={star}
                className={cn(
                  'h-5 w-5',
                  star <= Math.round(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted'
                )}
              />
            ))}
          </div>
          <p className="mt-2 text-sm text-muted-foreground">Based on {reviewCount} reviews</p>
        </div>

        <div className="space-y-3">
          {ratingDistribution.map(item => (
            <div key={item.stars} className="flex items-center gap-3">
              <span className="w-12 text-sm">{item.stars} stars</span>
              <Progress value={item.percentage} className="h-2 flex-1" />
              <span className="w-10 text-right text-sm text-muted-foreground">{item.percentage}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Write Review Button */}
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">Customer Reviews</h3>
        <Button onClick={() => setShowReviewForm(!showReviewForm)}>
          Write a Review
        </Button>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="rounded-lg border p-6">
          <h4 className="mb-4 font-semibold">Write Your Review</h4>
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm">Your Rating</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(star => (
                  <button key={star} className="p-1">
                    <Star className="h-6 w-6 text-muted hover:fill-yellow-400 hover:text-yellow-400" />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm">Your Review</label>
              <Textarea placeholder="Share your experience with this product..." rows={4} />
            </div>
            <Button>Submit Review</Button>
          </div>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.slice(0, visibleReviews).map(review => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      {/* Load More */}
      {visibleReviews < reviews.length && (
        <div className="text-center">
          <Button variant="outline" onClick={() => setVisibleReviews(prev => prev + 3)}>
            <ChevronDown className="mr-2 h-4 w-4" />
            Load More Reviews
          </Button>
        </div>
      )}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="rounded-lg border p-6">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={review.userAvatar} alt={review.userName} />
            <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-medium">{review.userName}</span>
              {review.verified && (
                <Badge variant="secondary" className="text-xs">
                  Verified Purchase
                </Badge>
              )}
            </div>
            <div className="mt-1 flex items-center gap-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star
                    key={star}
                    className={cn(
                      'h-4 w-4',
                      star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted'
                    )}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">{formatDate(review.createdAt)}</span>
            </div>
          </div>
        </div>
      </div>
      <h4 className="mt-4 font-semibold">{review.title}</h4>
      <p className="mt-2 text-muted-foreground">{review.content}</p>
      <div className="mt-4 flex items-center gap-4">
        <Button variant="ghost" size="sm" className="text-muted-foreground">
          <ThumbsUp className="mr-2 h-4 w-4" />
          Helpful ({review.helpful})
        </Button>
      </div>
    </div>
  );
}