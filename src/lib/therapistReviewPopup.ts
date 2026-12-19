export interface PopupReview {
  id: string;
  reviewer_name: string;
  rating: number;
  comment: string | null;
  therapist_fit?: string | null;
  is_verified: boolean;
  created_at: string;
  specialists: { id: string; name: string; image_url: string | null; is_active: boolean } | null;
}

export function isPositivePublicReview(review: PopupReview): boolean {
  return review.is_verified && Number.isInteger(review.rating) && review.rating >= 4 && review.rating <= 5
    && Boolean(review.specialists?.is_active && review.specialists.name.trim());
}

export function positiveTherapistFit(fit: string | null | undefined): string | null {
  return fit === "Very comfortable — felt safe and heard" || fit === "Comfortable — it went well" ? fit : null;
}

export function publicReviewerName(name: string): string {
  const trimmed = name.trim();
  if (!trimmed || /^(verified|anonymous|anon|client|a client|someone|patient|guest)\b/i.test(trimmed)
    || /[@\d]/.test(trimmed)) return "A client";
  return trimmed.split(/\s+/)[0];
}

export function allowsReviewPopup(path: string): boolean {
  if (path.startsWith("/learning/")) return false;
  return path === "/" || /^\/(learning|services|about|specialists|specialist|find-therapist|book-therapist|online-therapy|chat-therapy|blog|resources|therapy-in-uganda|therapy-in-kampala|counselling-services-uganda|depression-therapy-uganda|anxiety-counselling-uganda|relationship-counselling-uganda|marriage-counselling-kampala|therapist-near-me-kampala|therapy-for-teens-uganda|trauma-therapy-uganda|kenya|uganda|nigeria|ghana|south-africa|africa|diaspora|executives|students)(\/|$)/.test(path);
}

// Keep genuine ratings rotating throughout a visit until the visitor dismisses them.
export function reviewPopupDelay(visible: boolean, appearances: number): number {
  return visible ? 15000 : appearances === 0 ? 3000 : 12000;
}