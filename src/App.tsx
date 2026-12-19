import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PrivateRouteNoIndex from "./components/seo/PrivateRouteNoIndex";
import RouteErrorBoundary from "./components/RouteErrorBoundary";
import AdminDashboard from "./pages/AdminDashboard";
import Specialists from "./pages/Specialists";
import { lazy, Suspense } from "react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { AssessmentProvider } from "@/contexts/AssessmentContext";
import { CalmThemeProvider } from "@/contexts/CalmThemeContext";
// Keep Index eager — it's the LCP/landing route. Everything else is lazy
// so visitors download only the JS for the page they actually open.
import Index from "./pages/Index";
const NotFound = lazy(() => import("./pages/NotFound"));
const SupportGroups = lazy(() => import("./pages/SupportGroups"));
const ChatSessions = lazy(() => import("./pages/ChatSessions"));
const MoodCheckIn = lazy(() => import("./pages/MoodCheckIn"));
const MyGoals = lazy(() => import("./pages/MyGoals"));
const EmergencySupport = lazy(() => import("./pages/EmergencySupport"));
const EventsTraining = lazy(() => import("./pages/EventsTraining"));
const DonateTherapy = lazy(() => import("./pages/DonateTherapy"));
const WellnessReports = lazy(() => import("./pages/WellnessReports"));
const Meditations = lazy(() => import("./pages/Meditations"));
const ProfileSettings = lazy(() => import("./pages/ProfileSettings"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const AccountDeletion = lazy(() => import("./pages/AccountDeletion"));
const Services = lazy(() => import("./pages/Services"));
const About = lazy(() => import("./pages/About"));
const AuthorRaymond = lazy(() => import("./pages/AuthorRaymond"));
const Press = lazy(() => import("./pages/Press"));
const Resources = lazy(() => import("./pages/Resources"));
const Contact = lazy(() => import("./pages/Contact"));
const TruckDriversPost = lazy(() => import("./pages/blog/TruckDriversPost"));
const FoundersPost = lazy(() => import("./pages/blog/FoundersPost"));
const ChildrenMentalHealthPost = lazy(
  () => import("./pages/blog/ChildrenMentalHealthPost"),
);
const MIICPost = lazy(() => import("./pages/blog/MIICPost"));
const MTNPost = lazy(() => import("./pages/blog/MTNPost"));
const WorldMentalHealthDayPost = lazy(
  () => import("./pages/blog/WorldMentalHealthDayPost"),
);
const UICTPost = lazy(() => import("./pages/blog/UICTPost"));
const UICTWellnessPost = lazy(() => import("./pages/blog/UICTWellnessPost"));
const Blog = lazy(() => import("./pages/Blog"));
const MindCheck = lazy(() => import("./pages/MindCheck"));
const DepressionTest = lazy(() => import("./pages/tests/DepressionTest"));
const AnxietyTest = lazy(() => import("./pages/tests/AnxietyTest"));
const AdultADHDTest = lazy(() => import("./pages/tests/AdultADHDTest"));
const PTSDTest = lazy(() => import("./pages/tests/PTSDTest"));
const BorderlinePersonalityTest = lazy(
  () => import("./pages/tests/BorderlinePersonalityTest"),
);
const EatingDisorderTest = lazy(
  () => import("./pages/tests/EatingDisorderTest"),
);
const GamblingAddictionTest = lazy(
  () => import("./pages/tests/GamblingAddictionTest"),
);
const ManiaTest = lazy(() => import("./pages/tests/ManiaTest"));
const NarcissisticPersonalityTest = lazy(
  () => import("./pages/tests/NarcissisticPersonalityTest"),
);
const PostpartumDepressionTest = lazy(
  () => import("./pages/tests/PostpartumDepressionTest"),
);
const SexAddictionTest = lazy(() => import("./pages/tests/SexAddictionTest"));
const VideoGameAddictionTest = lazy(
  () => import("./pages/tests/VideoGameAddictionTest"),
);
const InternetAddictionTest = lazy(
  () => import("./pages/tests/InternetAddictionTest"),
);
const JobBurnoutTest = lazy(() => import("./pages/tests/JobBurnoutTest"));
const ToxicWorkplaceTest = lazy(
  () => import("./pages/tests/ToxicWorkplaceTest"),
);
const PanicDisorderTest = lazy(() => import("./pages/tests/PanicDisorderTest"));
const OCDTest = lazy(() => import("./pages/tests/OCDTest"));
const BipolarTest = lazy(() => import("./pages/tests/BipolarTest"));
const SocialAnxietyTest = lazy(() => import("./pages/tests/SocialAnxietyTest"));
const HoardingTest = lazy(() => import("./pages/tests/HoardingTest"));
const PsychosisTest = lazy(() => import("./pages/tests/PsychosisTest"));
const GriefTest = lazy(() => import("./pages/tests/GriefTest"));
const DIDTest = lazy(() => import("./pages/tests/DIDTest"));
const SchizophreniaTest = lazy(() => import("./pages/tests/SchizophreniaTest"));
const StressTest = lazy(() => import("./pages/tests/StressTest"));
const AgoraphobiaTest = lazy(() => import("./pages/tests/AgoraphobiaTest"));
const SeparationAnxietyTest = lazy(
  () => import("./pages/tests/SeparationAnxietyTest"),
);
const SleepDisorderTest = lazy(() => import("./pages/tests/SleepDisorderTest"));
const EmpathyDeficitTest = lazy(
  () => import("./pages/tests/EmpathyDeficitTest"),
);
const BingeEatingTest = lazy(() => import("./pages/tests/BingeEatingTest"));
const GenderDysphoriaTest = lazy(
  () => import("./pages/tests/GenderDysphoriaTest"),
);
const RelationshipHealthTest = lazy(
  () => import("./pages/tests/RelationshipHealthTest"),
);
const SociopathyTest = lazy(() => import("./pages/tests/SociopathyTest"));
const JobSatisfactionTest = lazy(
  () => import("./pages/tests/JobSatisfactionTest"),
);
const WorkLifeBalanceTest = lazy(
  () => import("./pages/tests/WorkLifeBalanceTest"),
);
const ImposterSyndromeTest = lazy(
  () => import("./pages/tests/ImposterSyndromeTest"),
);
const SADTest = lazy(() => import("./pages/tests/SADTest"));
const ForBusiness = lazy(() => import("./pages/ForBusiness"));
const PsychometricAssessments = lazy(() => import("./pages/PsychometricAssessments"));
const ForProfessionals = lazy(() => import("./pages/ForProfessionals"));
const DoctorRefer = lazy(() => import("./pages/professionals/DoctorRefer"));
const SpecialistProfile = lazy(() => import("./pages/SpecialistProfile"));
import ScrollToTop from "./components/ScrollToTop";
const AIChatWidget = lazy(() => import("./components/AIChatWidget"));
const TherapistReviewPopup = lazy(() => import("./components/TherapistReviewPopup"));
const WhisperFloatingWidget = lazy(() => import("./components/WhisperFloatingWidget"));
const GlobalBookingModal = lazy(() => import("./components/GlobalBookingModal"));
import DeferredMount from "./components/DeferredMount";
import HideOnAmaniPages from "./components/amani/HideOnAmaniPages";
import RoutePrefetcher from "./components/RoutePrefetcher";

const Learning = lazy(() => import("./pages/Learning"));
const CourseDetail = lazy(() => import("./pages/CourseDetail"));
const LessonViewer = lazy(() => import("./pages/LessonViewer"));
const CourseCertificate = lazy(() => import("./pages/CourseCertificate"));
const LearningDashboard = lazy(() => import("./pages/LearningDashboard"));
const StudentDashboard = lazy(() => import("./pages/StudentDashboard"));
const AdminFinance = lazy(
  () => import(/* webpackChunkName: "admin" */ "./pages/AdminFinance"),
);
const TherapistPortal = lazy(
  () => import(/* webpackChunkName: "therapist-portal" */ "./pages/TherapistPortal"),
);
const ClientPortal = lazy(
  () => import(/* webpackChunkName: "client-portal" */ "./pages/ClientPortal"),
);
const ClientLogin = lazy(() => import("./pages/ClientLogin"));
const ClientInvite = lazy(() => import("./pages/ClientInvite"));
const ClientConsent = lazy(() => import("./pages/ClientConsent"));
const MindCheckAnalytics = lazy(
  () => import(/* webpackChunkName: "admin" */ "./pages/MindCheckAnalytics"),
);
const Auth = lazy(() => import("./pages/Auth"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const OnlineTherapy = lazy(() => import("./pages/OnlineTherapy"));
const BookTherapist = lazy(() => import("./pages/BookTherapist"));
const ChatTherapy = lazy(() => import("./pages/ChatTherapy"));
const AppComingSoon = lazy(() => import("./pages/AppComingSoon"));
const WellbeingCheck = lazy(() => import("./pages/WellbeingCheck"));
const Trainings = lazy(() => import("./pages/Trainings"));
const CorporateWellbeingCheck = lazy(
  () => import("./pages/CorporateWellbeingCheck"),
);
const CorporateAdmin = lazy(
  () => import(/* webpackChunkName: "admin" */ "./pages/CorporateAdmin"),
);
const CampaignLanding = lazy(() => import("./pages/CampaignLanding"));
const Unsubscribe = lazy(() => import("./pages/Unsubscribe"));
const PaymentSuccess = lazy(() => import("./pages/PaymentSuccess"));
const PaymentCanceled = lazy(() => import("./pages/PaymentCanceled"));
const TherapyInUganda = lazy(() => import("./pages/TherapyInUganda"));
const TherapyInKampala = lazy(() => import("./pages/TherapyInKampala"));
const DepressionTherapyUganda = lazy(() => import("./pages/DepressionTherapyUganda"));
const PsychiatristKampala = lazy(() => import("./pages/PsychiatristKampala"));
const CounsellingServicesUganda = lazy(() => import("./pages/CounsellingServicesUganda"));
const MarriageCounsellingKampala = lazy(() => import("./pages/MarriageCounsellingKampala"));
const TherapistNearMeKampala = lazy(() => import("./pages/TherapistNearMeKampala"));
const AnxietyCounsellingUganda = lazy(() => import("./pages/AnxietyCounsellingUganda"));
const RelationshipCounsellingUganda = lazy(() => import("./pages/RelationshipCounsellingUganda"));
const TherapyForTeensUganda = lazy(() => import("./pages/TherapyForTeensUganda"));
const TraumaTherapyUganda = lazy(() => import("./pages/TraumaTherapyUganda"));
const AmaniAI = lazy(() => import("./pages/AmaniAI"));
const TalkToAmani = lazy(() => import("./pages/TalkToAmani"));
const AmaniEmbed = lazy(() => import("./pages/AmaniEmbed"));
const AdminAmani = lazy(() => import("./pages/AdminAmani"));
const CmsBlogPost = lazy(() => import("./pages/CmsBlogPost"));
const CmsEventPost = lazy(() => import("./pages/CmsEventPost"));
const ThankYou = lazy(() => import("./pages/ThankYou"));
const CorporateServiceRequest = lazy(
  () => import("./pages/CorporateServiceRequest"),
);
const Whisper = lazy(() => import("./pages/Whisper"));
const SessionFeedback = lazy(() => import("./pages/SessionFeedback"));
const Kenya = lazy(() => import("./pages/Kenya"));
const LocalizedTherapy = lazy(() => import("./pages/LocalizedTherapy"));
const Partners = lazy(() => import("./pages/Partners"));
const WellbeingCheckEmbed = lazy(() => import("./pages/WellbeingCheckEmbed"));
const CorporateDashboard = lazy(() => import("./pages/CorporateDashboard"));
const CorporateAssessments = lazy(() => import("./pages/CorporateAssessments"));
const AssessmentTake = lazy(() => import("./pages/AssessmentTake"));
const AssessmentDone = lazy(() => import("./pages/AssessmentDone"));
const AssessmentReport = lazy(() => import("./pages/AssessmentReport"));
const GlobalLanding = lazy(() => import("./pages/global/GlobalLanding"));
const KenyaCheck = lazy(() => import("./pages/KenyaCheck"));
const KenyaReferralRedirect = lazy(
  () => import("./pages/KenyaReferralRedirect"),
);

const queryClient = new QueryClient();

// Language support enabled - LanguageProvider wraps entire app

const RouteFallback = () => (
  <div
    className="min-h-[60vh] flex items-center justify-center"
    aria-busy="true"
    aria-live="polite"
  >
    <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <LanguageProvider>
        <AssessmentProvider>
          <CalmThemeProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <ScrollToTop />
              <RoutePrefetcher />
              <PrivateRouteNoIndex />
              <Suspense fallback={null}>
                <DeferredMount>
                  <HideOnAmaniPages>
                    <AIChatWidget />
                    <WhisperFloatingWidget />
                  </HideOnAmaniPages>
                </DeferredMount>
                <HideOnAmaniPages>
                  <TherapistReviewPopup />
                </HideOnAmaniPages>
                <GlobalBookingModal />
              </Suspense>

              <RouteErrorBoundary>
              <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                {/* Consolidated into /online-therapy to stop keyword cannibalisation */}
                <Route path="/virtual-therapy" element={<Navigate to="/online-therapy" replace />} />
                {/* SEO Landing Pages */}
                <Route path="/online-therapy" element={<OnlineTherapy />} />
                <Route path="/book-therapist" element={<BookTherapist />} />
                <Route
                  path="/mental-health-support"
                  element={<Navigate to="/online-therapy" replace />}
                />
                <Route path="/video-therapy" element={<Navigate to="/online-therapy" replace />} />
                <Route path="/chat-therapy" element={<ChatTherapy />} />
                <Route path="/app-coming-soon" element={<AppComingSoon />} />
                <Route path="/payment-success" element={<PaymentSuccess />} />
                <Route path="/payment-canceled" element={<PaymentCanceled />} />
                <Route path="/support-groups" element={<SupportGroups />} />
                <Route path="/chat-sessions" element={<ChatSessions />} />
                <Route path="/mood-check-in" element={<MoodCheckIn />} />
                <Route path="/my-goals" element={<MyGoals />} />
                <Route
                  path="/emergency-support"
                  element={<EmergencySupport />}
                />
                <Route path="/events-training" element={<EventsTraining />} />
                <Route
                  path="/events-training/trainings"
                  element={<Trainings />}
                />
                <Route
                  path="/corporate-wellbeing-check"
                  element={<CorporateWellbeingCheck />}
                />
                <Route path="/corporate-admin" element={<CorporateAdmin />} />
                {/* B2B ops (InnerSpark staff) vs company HR — keep names distinct in product */}
                <Route path="/check/:slug" element={<CampaignLanding />} />
                <Route path="/donate-therapy" element={<DonateTherapy />} />
                <Route path="/wellness-reports" element={<WellnessReports />} />
                <Route path="/meditations" element={<Meditations />} />
                <Route
                  path="/find-therapist"
                  element={<Navigate to="/specialists" replace />}
                />
                <Route path="/profile-settings" element={<ProfileSettings />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms-of-service" element={<TermsOfService />} />
                <Route path="/cookie-policy" element={<CookiePolicy />} />
                <Route path="/account-deletion" element={<AccountDeletion />} />
                <Route path="/services" element={<Services />} />
                <Route path="/about" element={<About />} />
                <Route path="/about/raymond" element={<AuthorRaymond />} />
                <Route path="/press" element={<Press />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/contact" element={<Contact />} />
                {/* <Route path="/careers" element={<Careers />} /> */}
                <Route path="/for-business" element={<ForBusiness />} />
                <Route path="/for-business/psychometric-assessments" element={<PsychometricAssessments />} />
                <Route path="/psychometric-assessments" element={<Navigate to="/for-business/psychometric-assessments" replace />} />
                <Route
                  path="/for-professionals"
                  element={<ForProfessionals />}
                />
                <Route
                  path="/for-professionals/refer"
                  element={<DoctorRefer />}
                />
                <Route path="/specialists" element={<Specialists />} />
                <Route
                  path="/specialists/:id"
                  element={<SpecialistProfile />}
                />
                <Route path="/learning" element={<Learning />} />
                <Route
                  path="/learning/dashboard"
                  element={<LearningDashboard />}
                />
                <Route
                  path="/learning/student-dashboard"
                  element={<StudentDashboard />}
                />
                <Route
                  path="/learning/admin-dashboard"
                  element={<AdminDashboard />}
                />
                <Route path="/admin/finance" element={<AdminFinance />} />
                <Route path="/therapist" element={<TherapistPortal />} />
                <Route path="/therapist-portal" element={<Navigate to="/therapist" replace />} />
                <Route path="/portals" element={<Navigate to="/auth" replace />} />
                <Route path="/consent/:token" element={<ClientConsent />} />
                <Route path="/client-login" element={<ClientLogin />} />
                <Route path="/client-invite/:invite" element={<ClientInvite />} />
                <Route path="/client-dashboard" element={<ClientPortal />} />
                {/* Old permanent links: never read the token, always send to sign-in */}
                <Route path="/my-progress/*" element={<Navigate to="/client-login" replace />} />
                <Route path="/learning/:courseId" element={<CourseDetail />} />
                <Route
                  path="/learning/:courseId/certificate"
                  element={<CourseCertificate />}
                />
                <Route
                  path="/learning/:courseId/module/:moduleId/lesson/:lessonId"
                  element={<LessonViewer />}
                />
                <Route path="/blog" element={<Blog />} />
                {/* Dead high-intent URLs that Google still ranks — send people to real money pages */}
                <Route path="/blog/how-much-does-therapy-cost-in-uganda-price-guide" element={<Navigate to="/therapy-in-uganda" replace />} />
                {/* Merged posts: old addresses go to the post that kept the content */}
                <Route path="/blog/find-a-therapist-in-uganda" element={<Navigate to="/blog/find-therapist-kampala" replace />} />
                <Route path="/blog/cost-of-therapy-in-kampala-2026" element={<Navigate to="/blog/therapy-cost-uganda" replace />} />
                <Route path="/blog/burnout-kampala-professionals" element={<Navigate to="/blog/workplace-burnout-uganda" replace />} />
                <Route path="/blog/men-therapy-uganda" element={<Navigate to="/blog/why-more-ugandan-men-are-quietly-seeking-therapy-online" replace />} />
                <Route path="/wellbeing-check" element={<WellbeingCheck />} />
                <Route path="/whisper" element={<Whisper />} />
                <Route path="/whisper/:token" element={<Whisper />} />
                <Route path="/amani-ai" element={<AmaniAI />} />
                <Route path="/talk-to-amani" element={<TalkToAmani />} />
                <Route path="/amani-embed" element={<AmaniEmbed />} />
                <Route path="/admin/amani" element={<AdminAmani />} />
                <Route path="/teletherapy" element={<Navigate to="/book-therapist" replace />} />
                <Route path="/mind-check" element={<MindCheck />} />
                <Route
                  path="/mind-check/analytics"
                  element={<MindCheckAnalytics />}
                />
                <Route
                  path="/mind-check/depression"
                  element={<DepressionTest />}
                />
                <Route path="/mind-check/anxiety" element={<AnxietyTest />} />
                <Route
                  path="/mind-check/adult-adhd"
                  element={<AdultADHDTest />}
                />
                <Route path="/mind-check/ptsd" element={<PTSDTest />} />
                <Route
                  path="/mind-check/bpd"
                  element={<BorderlinePersonalityTest />}
                />
                <Route
                  path="/mind-check/eating-disorder"
                  element={<EatingDisorderTest />}
                />
                <Route
                  path="/mind-check/gambling-addiction"
                  element={<GamblingAddictionTest />}
                />
                <Route path="/mind-check/mania" element={<ManiaTest />} />
                <Route
                  path="/mind-check/npd"
                  element={<NarcissisticPersonalityTest />}
                />
                <Route
                  path="/mind-check/postpartum"
                  element={<PostpartumDepressionTest />}
                />
                {/* New Assessment Tests */}
                <Route
                  path="/mind-check/sex-addiction"
                  element={<SexAddictionTest />}
                />
                <Route
                  path="/mind-check/video-game-addiction"
                  element={<VideoGameAddictionTest />}
                />
                <Route
                  path="/mind-check/internet-addiction"
                  element={<InternetAddictionTest />}
                />
                <Route
                  path="/mind-check/job-burnout"
                  element={<JobBurnoutTest />}
                />
                <Route
                  path="/mind-check/toxic-workplace"
                  element={<ToxicWorkplaceTest />}
                />
                <Route
                  path="/mind-check/panic-disorder"
                  element={<PanicDisorderTest />}
                />
                <Route path="/mind-check/ocd" element={<OCDTest />} />
                <Route path="/mind-check/bipolar" element={<BipolarTest />} />
                <Route
                  path="/mind-check/social-anxiety"
                  element={<SocialAnxietyTest />}
                />
                <Route path="/mind-check/hoarding" element={<HoardingTest />} />
                <Route
                  path="/mind-check/psychosis"
                  element={<PsychosisTest />}
                />
                <Route path="/mind-check/grief" element={<GriefTest />} />
                <Route path="/mind-check/did" element={<DIDTest />} />
                <Route
                  path="/mind-check/schizophrenia"
                  element={<SchizophreniaTest />}
                />
                <Route path="/mind-check/stress" element={<StressTest />} />
                <Route
                  path="/mind-check/agoraphobia"
                  element={<AgoraphobiaTest />}
                />
                <Route
                  path="/mind-check/separation-anxiety"
                  element={<SeparationAnxietyTest />}
                />
                <Route
                  path="/mind-check/sleep-disorder"
                  element={<SleepDisorderTest />}
                />
                <Route
                  path="/mind-check/empathy-deficit"
                  element={<EmpathyDeficitTest />}
                />
                <Route
                  path="/mind-check/binge-eating"
                  element={<BingeEatingTest />}
                />
                <Route
                  path="/mind-check/gender-dysphoria"
                  element={<GenderDysphoriaTest />}
                />
                <Route
                  path="/mind-check/relationship-health"
                  element={<RelationshipHealthTest />}
                />
                <Route
                  path="/mind-check/sociopath"
                  element={<SociopathyTest />}
                />
                <Route
                  path="/mind-check/job-satisfaction"
                  element={<JobSatisfactionTest />}
                />
                <Route
                  path="/mind-check/work-life-balance"
                  element={<WorkLifeBalanceTest />}
                />
                <Route
                  path="/mind-check/imposter-syndrome"
                  element={<ImposterSyndromeTest />}
                />
                <Route path="/mind-check/sad" element={<SADTest />} />
                <Route
                  path="/events-training/truck-drivers-retirement-training"
                  element={<TruckDriversPost />}
                />
                <Route
                  path="/events-training/founders-mindset-training"
                  element={<FoundersPost />}
                />
                <Route
                  path="/events-training/children-mental-health-awareness"
                  element={<ChildrenMentalHealthPost />}
                />
                <Route
                  path="/events-training/miic-wellness-innovation"
                  element={<MIICPost />}
                />
                <Route
                  path="/events-training/mtn-internship-anxiety"
                  element={<MTNPost />}
                />
                <Route
                  path="/events-training/world-mental-health-day-2024"
                  element={<WorldMentalHealthDayPost />}
                />
                <Route
                  path="/events-training/uict-mental-health-training"
                  element={<UICTPost />}
                />
                <Route
                  path="/events-training/uict-wellness-activity-day"
                  element={<UICTWellnessPost />}
                />
                {/* Location SEO Pages */}
                <Route
                  path="/therapy-in-uganda"
                  element={<LocalizedTherapy marketOverride="uganda" />}
                />
                <Route
                  path="/therapy-in-kampala"
                  element={<TherapyInKampala />}
                />
                {/* CMS-driven dynamic blog posts */}
                {/* CMS-driven dynamic posts (fallback after hardcoded routes) */}
                <Route path="/blog/:slug" element={<CmsBlogPost />} />
                <Route
                  path="/events-training/:slug"
                  element={<CmsEventPost />}
                />
                <Route path="/unsubscribe" element={<Unsubscribe />} />
                <Route path="/feedback" element={<SessionFeedback />} />
                <Route path="/kenya" element={<Kenya />} />
                {/* Country money pages — Kenya-style high-intent (local price + Book + WhatsApp) */}
                <Route path="/south-africa" element={<LocalizedTherapy marketOverride="south-africa" />} />
                <Route path="/tanzania" element={<LocalizedTherapy marketOverride="tanzania" />} />
                <Route path="/nigeria" element={<LocalizedTherapy marketOverride="nigeria" />} />
                <Route path="/ghana" element={<LocalizedTherapy marketOverride="ghana" />} />
                <Route path="/gambia" element={<LocalizedTherapy marketOverride="gambia" />} />
                <Route path="/usa" element={<LocalizedTherapy marketOverride="usa" />} />
                <Route path="/rwanda" element={<LocalizedTherapy marketOverride="rwanda" />} />
                <Route path="/botswana" element={<LocalizedTherapy marketOverride="botswana" />} />
                <Route path="/namibia" element={<LocalizedTherapy marketOverride="namibia" />} />
                <Route path="/canada" element={<LocalizedTherapy marketOverride="canada" />} />
                <Route path="/uk" element={<LocalizedTherapy marketOverride="uk" />} />
                <Route path="/ireland" element={<LocalizedTherapy marketOverride="ireland" />} />
                <Route path="/germany" element={<LocalizedTherapy marketOverride="germany" />} />
                <Route path="/france" element={<LocalizedTherapy marketOverride="france" />} />
                <Route path="/netherlands" element={<LocalizedTherapy marketOverride="netherlands" />} />
                <Route path="/switzerland" element={<LocalizedTherapy marketOverride="switzerland" />} />
                <Route path="/belgium" element={<LocalizedTherapy marketOverride="belgium" />} />
                <Route path="/spain" element={<LocalizedTherapy marketOverride="spain" />} />
                <Route path="/portugal" element={<LocalizedTherapy marketOverride="portugal" />} />
                <Route path="/italy" element={<LocalizedTherapy marketOverride="italy" />} />
                <Route path="/norway" element={<LocalizedTherapy marketOverride="norway" />} />
                <Route path="/sweden" element={<LocalizedTherapy marketOverride="sweden" />} />
                <Route path="/denmark" element={<LocalizedTherapy marketOverride="denmark" />} />
                <Route path="/finland" element={<LocalizedTherapy marketOverride="finland" />} />
                <Route path="/australia" element={<LocalizedTherapy marketOverride="australia" />} />
                <Route path="/new-zealand" element={<LocalizedTherapy marketOverride="new-zealand" />} />
                <Route path="/online-therapy-nigeria" element={<GlobalLanding slug="online-therapy-nigeria" />} />
                <Route path="/online-therapy-ghana" element={<GlobalLanding slug="online-therapy-ghana" />} />
                <Route path="/online-therapy-tanzania" element={<GlobalLanding slug="online-therapy-tanzania" />} />
                <Route path="/online-therapy-south-africa" element={<GlobalLanding slug="online-therapy-south-africa" />} />
                <Route path="/online-therapy-africa" element={<GlobalLanding slug="online-therapy-africa" />} />
                <Route path="/online-therapy-diaspora" element={<GlobalLanding slug="online-therapy-diaspora" />} />
                <Route path="/ghana" element={<LocalizedTherapy marketOverride="ghana" />} />
                <Route path="/gambia" element={<LocalizedTherapy marketOverride="gambia" />} />
                <Route path="/usa" element={<LocalizedTherapy marketOverride="usa" />} />
                <Route path="/rwanda" element={<LocalizedTherapy marketOverride="rwanda" />} />
                <Route path="/botswana" element={<LocalizedTherapy marketOverride="botswana" />} />
                <Route path="/namibia" element={<LocalizedTherapy marketOverride="namibia" />} />
                <Route path="/canada" element={<LocalizedTherapy marketOverride="canada" />} />
                <Route path="/uk" element={<LocalizedTherapy marketOverride="uk" />} />
                <Route path="/ireland" element={<LocalizedTherapy marketOverride="ireland" />} />
                <Route path="/germany" element={<LocalizedTherapy marketOverride="germany" />} />
                <Route path="/france" element={<LocalizedTherapy marketOverride="france" />} />
                <Route path="/netherlands" element={<LocalizedTherapy marketOverride="netherlands" />} />
                <Route path="/switzerland" element={<LocalizedTherapy marketOverride="switzerland" />} />
                <Route path="/belgium" element={<LocalizedTherapy marketOverride="belgium" />} />
                <Route path="/spain" element={<LocalizedTherapy marketOverride="spain" />} />
                <Route path="/portugal" element={<LocalizedTherapy marketOverride="portugal" />} />
                <Route path="/italy" element={<LocalizedTherapy marketOverride="italy" />} />
                <Route path="/norway" element={<LocalizedTherapy marketOverride="norway" />} />
                <Route path="/sweden" element={<LocalizedTherapy marketOverride="sweden" />} />
                <Route path="/denmark" element={<LocalizedTherapy marketOverride="denmark" />} />
                <Route path="/finland" element={<LocalizedTherapy marketOverride="finland" />} />
                <Route path="/australia" element={<LocalizedTherapy marketOverride="australia" />} />
                <Route path="/new-zealand" element={<LocalizedTherapy marketOverride="new-zealand" />} />
                <Route path="/partners" element={<Partners />} />
                <Route path="/wellbeing-check/embed" element={<WellbeingCheckEmbed />} />
                <Route path="/corporate-dashboard" element={<CorporateDashboard />} />
                <Route path="/corporate-assessments" element={<CorporateAssessments />} />
                <Route path="/corporate-assessments/report/:token" element={<AssessmentReport />} />
                <Route path="/assess/:token" element={<AssessmentTake />} />
                <Route path="/assess/:token/done" element={<AssessmentDone />} />
                <Route
                  path="/kenya/ref/:slug"
                  element={<KenyaReferralRedirect />}
                />
                <Route path="/ref/:slug" element={<KenyaReferralRedirect />} />
                <Route path="/check/kenya" element={<KenyaCheck />} />
                {/* Thank You / Conversion Tracking pages */}
                <Route
                  path="/thank-you-booking"
                  element={<ThankYou type="booking" />}
                />
                <Route
                  path="/thank-you-contact"
                  element={<ThankYou type="contact" />}
                />
                <Route
                  path="/thank-you-corporate"
                  element={<ThankYou type="corporate" />}
                />
                <Route
                  path="/corporate/service-request"
                  element={<CorporateServiceRequest />}
                />
                <Route
                  path="/thank-you-referral"
                  element={<ThankYou type="referral" />}
                />
                <Route
                  path="/thank-you-newsletter"
                  element={<ThankYou type="newsletter" />}
                />
                <Route
                  path="/thank-you-download"
                  element={<ThankYou type="download" />}
                />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="/depression-therapy-uganda" element={<DepressionTherapyUganda />} />
                <Route path="/anxiety-counselling-uganda" element={<AnxietyCounsellingUganda />} />
                <Route path="/relationship-counselling-uganda" element={<RelationshipCounsellingUganda />} />
                <Route path="/therapy-for-teens-uganda" element={<TherapyForTeensUganda />} />
                <Route path="/trauma-therapy-uganda" element={<TraumaTherapyUganda />} />
                <Route path="/psychiatrist-kampala" element={<PsychiatristKampala />} />
                <Route path="/counselling-services-uganda" element={<CounsellingServicesUganda />} />
                <Route path="/marriage-counselling-kampala" element={<MarriageCounsellingKampala />} />
                <Route path="/therapist-near-me-kampala" element={<TherapistNearMeKampala />} />
                {/* Global / country & segment landing pages */}
                <Route path="/online-therapy-africa" element={<GlobalLanding slug="online-therapy-africa" />} />
                <Route path="/online-therapy-diaspora" element={<GlobalLanding slug="online-therapy-diaspora" />} />
                <Route path="/therapy-for-executives" element={<GlobalLanding slug="therapy-for-executives" />} />
                <Route path="/therapy-for-students-africa" element={<GlobalLanding slug="therapy-for-students-africa" />} />
                <Route path="/online-therapy-nigeria" element={<GlobalLanding slug="online-therapy-nigeria" />} />
                <Route path="/online-therapy-ghana" element={<GlobalLanding slug="online-therapy-ghana" />} />
                <Route path="/online-therapy-south-africa" element={<GlobalLanding slug="online-therapy-south-africa" />} />
                <Route path="/online-therapy-tanzania" element={<GlobalLanding slug="online-therapy-tanzania" />} />
                {/* Keyword aliases → local-currency market pages */}
                <Route path="/therapy-in-nigeria" element={<Navigate to="/nigeria" replace />} />
                <Route path="/therapy-in-ghana" element={<Navigate to="/ghana" replace />} />
                <Route path="/therapy-in-tanzania" element={<Navigate to="/tanzania" replace />} />
                <Route path="/therapy-in-kenya" element={<Navigate to="/kenya" replace />} />
                <Route path="/therapy-in-gambia" element={<Navigate to="/gambia" replace />} />
                <Route path="/therapy-in-the-gambia" element={<Navigate to="/gambia" replace />} />
                <Route path="/therapy-in-south-africa" element={<Navigate to="/online-therapy-south-africa" replace />} />
                <Route path="/therapy-for-africans-abroad" element={<Navigate to="/online-therapy-diaspora" replace />} />
                <Route path="/therapy-for-africans-in-the-usa" element={<Navigate to="/usa" replace />} />
                <Route path="/therapy-for-students-africa" element={<GlobalLanding slug="therapy-for-students-africa" />} />
                <Route path="/online-therapy-nigeria" element={<GlobalLanding slug="online-therapy-nigeria" />} />
                <Route path="/online-therapy-ghana" element={<GlobalLanding slug="online-therapy-ghana" />} />
                <Route path="/online-therapy-south-africa" element={<GlobalLanding slug="online-therapy-south-africa" />} />
                <Route path="/online-therapy-tanzania" element={<GlobalLanding slug="online-therapy-tanzania" />} />
                {/* Keyword aliases → local market / global pages */}
                <Route path="/therapy-in-nigeria" element={<Navigate to="/nigeria" replace />} />
                <Route path="/therapy-in-ghana" element={<Navigate to="/ghana" replace />} />
                <Route path="/therapy-in-tanzania" element={<Navigate to="/tanzania" replace />} />
                <Route path="/therapy-in-kenya" element={<Navigate to="/kenya" replace />} />
                <Route path="/therapy-in-gambia" element={<Navigate to="/gambia" replace />} />
                <Route path="/therapy-in-the-gambia" element={<Navigate to="/gambia" replace />} />
                <Route path="/therapy-in-south-africa" element={<Navigate to="/online-therapy-south-africa" replace />} />
                <Route path="/therapy-for-africans-abroad" element={<Navigate to="/online-therapy-diaspora" replace />} />
                <Route path="/therapy-for-africans-in-the-usa" element={<Navigate to="/usa" replace />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
              </Suspense>
              </RouteErrorBoundary>
            </BrowserRouter>
          </TooltipProvider>
          </CalmThemeProvider>
        </AssessmentProvider>
      </LanguageProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
