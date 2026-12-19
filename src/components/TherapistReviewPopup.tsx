import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Star, UserRound, X } from "lucide-react";
import { formatDistanceToNowStrict } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { allowsReviewPopup, isPositivePublicReview, publicReviewerName, reviewPopupDelay, type PopupReview } from "@/lib/therapistReviewPopup";
import FloatingWhatsApp from "./FloatingWhatsApp";

export default function TherapistReviewPopup() {
  const { pathname } = useLocation();
  const allowed = allowsReviewPopup(pathname);
  const [dismissed, setDismissed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(0);
  const [cookieBannerHeight, setCookieBannerHeight] = useState(0);
  useEffect(() => {
    const update = () => {
      const banner = document.querySelector<HTMLElement>("[data-cookie-banner]");
      setCookieBannerHeight(banner?.getBoundingClientRect().height ?? 0);
    };
    const observer = new MutationObserver(update);
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", update);
    update();
    return () => { observer.disconnect(); window.removeEventListener("resize", update); };
  }, []);
  const { data: reviews = [] } = useQuery({
    queryKey: ["positive-public-therapist-reviews"],
    enabled: allowed && !dismissed,
    staleTime: 10 * 60 * 1000,
    retry: false,
    queryFn: async () => {
      const { data, error } = await supabase.from("specialist_reviews")
        .select("id, reviewer_name, rating, comment, is_verified, created_at, specialists!inner(id, name, image_url, is_active)")
        .eq("is_verified", true).gte("rating", 4).lte("rating", 5).eq("specialists.is_active", true)
        .order("created_at", { ascending: false }).order("id", { ascending: false }).limit(12);
      if (error) throw error;
      return (data as PopupReview[]).filter(isPositivePublicReview);
    },
  });

  useEffect(() => {
    if (!allowed || dismissed || !reviews.length) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      if (visible) {
        setVisible(false);
        setIndex((current) => (current + 1) % reviews.length);
        setShown((current) => current + 1);
      } else setVisible(true);
    }, reviewPopupDelay(visible, shown));
    return () => window.clearTimeout(timer);
  }, [allowed, dismissed, reviews.length, shown, visible]);

  const review = reviews[index % (reviews.length || 1)];
  const showCard = allowed && !dismissed && visible && Boolean(review);
  const close = () => { setDismissed(true); setVisible(false); };
  const date = review ? new Date(review.created_at) : null;
  const dateLabel = date && Number.isFinite(date.getTime()) && date <= new Date()
    ? formatDistanceToNowStrict(date, { addSuffix: true }) : null;

  return <>
    <FloatingWhatsApp hideInvitation={showCard} />
    {showCard && review.specialists && (
      <aside aria-label="Client therapist review" style={cookieBannerHeight ? { bottom: cookieBannerHeight + 16 } : undefined} className="fixed bottom-28 left-6 z-40 w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-xl max-md:bottom-64 max-md:left-4">
        <button type="button" onClick={close} aria-label="Dismiss therapist review" className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <X className="h-4 w-4" />
        </button>
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent text-primary">
            {review.specialists.image_url ? <img src={review.specialists.image_url} alt={review.specialists.name} className="h-full w-full object-cover" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} /> : <UserRound className="h-6 w-6" />}
          </div>
          <div className="min-w-0 flex-1 pr-5">
            <p className="text-sm leading-5">{publicReviewerName(review.reviewer_name)} rated a session with <span className="font-semibold">{review.specialists.name}</span></p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span role="img" aria-label={`${review.rating} out of 5 stars`} className="flex gap-0.5 text-review-star">
                {Array.from({ length: 5 }, (_, star) => <Star key={star} aria-hidden="true" className={`h-3.5 w-3.5 ${star < review.rating ? "fill-current" : "text-muted-foreground/30"}`} />)}
              </span>
              {dateLabel && <span className="text-xs text-muted-foreground">{dateLabel}</span>}
            </div>
            {review.comment?.trim() ? <p className="mt-2 line-clamp-3 text-sm leading-5 text-muted-foreground">“{review.comment.trim()}”</p> : <p className="mt-2 text-xs text-muted-foreground">Positive client rating</p>}
            <Link to={`/specialists/${review.specialists.id}`} onClick={close} className="mt-3 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Book Now <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </aside>
    )}
  </>;
}