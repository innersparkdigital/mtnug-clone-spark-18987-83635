import { describe, expect, it } from "vitest";
import { allowsReviewPopup, isPositivePublicReview, positiveTherapistFit, publicReviewerName, reviewPopupDelay, type PopupReview } from "../lib/therapistReviewPopup";

const review: PopupReview = {
  id: "review-1", reviewer_name: "Verified Client", rating: 5, comment: null,
  is_verified: true, created_at: "2026-11-11T18:31:27Z",
  specialists: { id: "therapist-1", name: "Therapist", image_url: null, is_active: true },
};

describe("positive public therapist feedback", () => {
  it("shows only genuine positive structured therapist-fit answers", () => {
    expect(positiveTherapistFit("Very comfortable — felt safe and heard")).toBe("Very comfortable — felt safe and heard");
    expect(positiveTherapistFit("Comfortable — it went well")).toBe("Comfortable — it went well");
    for (const fit of ["Neutral — needs more time", "Not the right fit for me", "Private free-text comment", "", null, undefined]) {
      expect(positiveTherapistFit(fit)).toBeNull();
    }
  });
  it("shows promptly and keeps scheduling ratings beyond three appearances", () => {
    expect(reviewPopupDelay(false, 0)).toBe(3000);
    expect(reviewPopupDelay(true, 0)).toBe(15000);
    expect(reviewPopupDelay(false, 3)).toBe(12000);
    expect(reviewPopupDelay(false, 20)).toBe(12000);
  });
  it("accepts only verified four- and five-star reviews", () => {
    expect(isPositivePublicReview(review)).toBe(true);
    expect(isPositivePublicReview({ ...review, rating: 4 })).toBe(true);
    expect(isPositivePublicReview({ ...review, rating: 3 })).toBe(false);
    expect(isPositivePublicReview({ ...review, rating: 6 })).toBe(false);
    expect(isPositivePublicReview({ ...review, is_verified: false })).toBe(false);
  });
  it("does not promote an inactive or missing therapist", () => {
    expect(isPositivePublicReview({ ...review, specialists: null })).toBe(false);
    expect(isPositivePublicReview({ ...review, specialists: { ...review.specialists!, is_active: false } })).toBe(false);
  });
  it("preserves anonymity and limits public names to the first name", () => {
    expect(publicReviewerName("Verified Client")).toBe("A client");
    expect(publicReviewerName("Anonymous")).toBe("A client");
    expect(publicReviewerName("name@example.com")).toBe("A client");
    expect(publicReviewerName("  Sarah Namara  ")).toBe("Sarah");
  });
  it("keeps booking prompts off private and screening pages", () => {
    for (const path of ["/", "/learning", "/specialist/123", "/blog/example"]) expect(allowsReviewPopup(path)).toBe(true);
    for (const path of ["/admin", "/learning/admin-dashboard", "/learning/student-dashboard", "/therapist-portal", "/client-portal", "/auth", "/mind-check", "/corporate-wellbeing-check", "/session-feedback/123", "/payment-success"]) expect(allowsReviewPopup(path)).toBe(false);
  });
});