import {
  ChevronDown,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";
import { Link } from "react-router-dom";
import { LanguageSelector } from "@/components/LanguageSelector";
import dataProtectionLogo from "@/assets/compliance/personal-data-protection-office-uganda.png.asset.json";

const companyLinks = [
  { to: "/about", label: "About InnerSpark" },
  { to: "/blog", label: "Blog" },
  { to: "/events-training", label: "Events & training" },
  { to: "/contact", label: "Contact us" },
  { to: "/donate-therapy", label: "Donate Therapy" },
  { to: "/therapist", label: "Therapist Portal login" },
  { to: "/corporate-dashboard", label: "Company administrator login" },
];

const serviceLinks = [
  { to: "/online-therapy", label: "Online Therapy" },
  { to: "/specialists", label: "Find a Therapist" },
  { to: "/support-groups", label: "Support Groups" },
  { to: "/mind-check", label: "Mind-Check" },
  { to: "/whisper", label: "Whisper" },
  { to: "/amani-ai", label: "Amani AI" },
  { to: "/for-business", label: "InnerSpark for Business" },
  { to: "/corporate-wellbeing-check", label: "Corporate Screening" },
  { to: "/blog/corporate-wellbeing-screening-uganda", label: "Corporate Screening Guide — UGX 7,500" },
  { to: "/learning", label: "Learning Hub" },
  { to: "/for-business/psychometric-assessments", label: "Psychometric Assessments" },
  { to: "/events-training/trainings", label: "S.P.A.R.K Training" },
];

const locationLinks = [
  { to: "/online-therapy-africa", label: "Online therapy in Africa" },
  { to: "/online-therapy-diaspora", label: "Online therapy worldwide — everyone welcome" },
  { to: "/online-therapy-nigeria", label: "Therapy in Nigeria" },
  { to: "/online-therapy-ghana", label: "Therapy in Ghana" },
  { to: "/online-therapy-south-africa", label: "Therapy in South Africa" },
  { to: "/kenya", label: "Therapy in Kenya" },
  { to: "/nigeria", label: "Therapy in Nigeria — local pricing" },
  { to: "/tanzania", label: "Therapy in Tanzania" },
  { to: "/rwanda", label: "Therapy in Rwanda" },
  { to: "/botswana", label: "Therapy in Botswana" },
  { to: "/namibia", label: "Therapy in Namibia" },
  { to: "/canada", label: "Therapy in Canada" },
  { to: "/uk", label: "Therapy in United Kingdom" },
  { to: "/ireland", label: "Therapy in Ireland" },
  { to: "/germany", label: "Therapy in Germany" },
  { to: "/france", label: "Therapy in France" },
  { to: "/netherlands", label: "Therapy in Netherlands" },
  { to: "/switzerland", label: "Therapy in Switzerland" },
  { to: "/belgium", label: "Therapy in Belgium" },
  { to: "/spain", label: "Therapy in Spain" },
  { to: "/portugal", label: "Therapy in Portugal" },
  { to: "/italy", label: "Therapy in Italy" },
  { to: "/norway", label: "Therapy in Norway" },
  { to: "/sweden", label: "Therapy in Sweden" },
  { to: "/denmark", label: "Therapy in Denmark" },
  { to: "/finland", label: "Therapy in Finland" },
  { to: "/australia", label: "Therapy in Australia" },
  { to: "/new-zealand", label: "Therapy in New Zealand" },
  { to: "/ghana", label: "Therapy in Ghana — local pricing" },
  { to: "/gambia", label: "Therapy in The Gambia" },
  { to: "/usa", label: "Therapy in the USA — everyone welcome" },
  { to: "/therapy-in-uganda", label: "Therapy in Uganda" },
  { to: "/therapy-for-executives", label: "Therapy for executives & leaders" },
  { to: "/therapy-for-students-africa", label: "Therapy for students" },
];

const socialLinks = [
  { href: "https://www.facebook.com/innersparkrecover", Icon: Facebook, label: "Facebook" },
  { href: "https://x.com/innersparkrcv", Icon: Twitter, label: "Twitter" },
  { href: "https://www.linkedin.com/in/inner-spark-581014326/", Icon: Linkedin, label: "LinkedIn" },
  { href: "https://instagram.com/innersparkrecover", Icon: Instagram, label: "Instagram" },
  { href: "https://www.youtube.com/@INNERSPARK36", Icon: Youtube, label: "YouTube" },
];

const footerLinkClass = "text-sm text-primary-foreground/75 transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary";

const Footer = () => {
  return (
    <footer className="bg-background px-3 pb-4 pt-2 sm:px-5 sm:pb-6">
      <div className="container mx-auto overflow-hidden rounded-[2rem] bg-primary text-primary-foreground shadow-[var(--shadow-primary)]">
        <div className="grid gap-10 p-7 sm:p-10 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.95fr_1.15fr] lg:gap-9 lg:p-12">
          <div>
            <Link to="/" className="font-display text-2xl font-bold tracking-tight">
              InnerSpark <span className="text-primary-foreground/75">Africa</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-primary-foreground/75">
              Africa&apos;s accessible mental wellness platform, connecting individuals, organisations and communities to therapists and self-care tools.
            </p>
            <p className="mt-6 max-w-sm text-sm leading-6 text-primary-foreground">
              Innerspark is registered with the Personal Data Protection Office in Uganda as both a data processor and a data controller.
            </p>
            <div className="mt-5 inline-flex rounded-2xl bg-background p-3">
              <img
                src={dataProtectionLogo.url}
                alt="Personal Data Protection Office, Uganda"
                width={263}
                height={149}
                loading="lazy"
                className="h-auto w-40 max-w-full"
              />
            </div>
          </div>

          <nav aria-label="Company links">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.14em]">Company</h2>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={footerLinkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Service links">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.14em]">Our services</h2>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={footerLinkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.14em]">Contact us</h2>
            <ul className="mt-5 space-y-4 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <div className="space-y-1">
                  <a href="tel:+256792085773" className="block hover:text-primary-foreground">+256 792 085 773</a>
                  <a href="tel:+256740616404" className="block hover:text-primary-foreground">+256 740 616 404</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <a href="mailto:info@innersparkafrica.com" className="break-all hover:text-primary-foreground">
                  info@innersparkafrica.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <address className="not-italic leading-6">
                  <span className="block font-semibold text-primary-foreground">Innerspark Recovery Limited.</span>
                  National ICT Innovation Hub Nakawa, Plot 19-21 Port Bell Road, P.O Box 202006, Nakawa, Uganda
                </address>
              </li>
            </ul>

            <a
              href="https://wa.me/256792085773?text=Hi%20InnerSpark%2C%20I'd%20like%20to%20chat"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>

            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <details className="group border-t border-primary-foreground/20">
          <summary className="flex cursor-pointer list-none flex-col items-start justify-between gap-4 px-7 py-5 sm:flex-row sm:items-center sm:px-10 lg:px-12 [&::-webkit-details-marker]:hidden">
            <div>
              <h2 className="font-display text-base font-semibold">Where we work</h2>
              <p className="mt-1 text-sm text-primary-foreground/75">Online therapy across Africa and worldwide</p>
            </div>
            <span className="flex shrink-0 items-center gap-2 text-sm font-medium">
              <span className="hidden sm:inline">Explore {locationLinks.length} locations</span>
              <span className="sm:hidden">View locations</span>
              <ChevronDown className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
            </span>
          </summary>
          <nav aria-label="Where we work" className="px-7 pb-8 sm:px-10 lg:px-12">
            <ul className="grid gap-x-8 gap-y-3 border-t border-primary-foreground/15 pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {locationLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={footerLinkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </details>

        <div className="flex flex-col gap-5 border-t border-primary-foreground/20 px-7 py-5 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-12">
          <a
            href="https://wa.me/256792085773?text=I%20need%20urgent%20mental%20health%20support"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Need urgent help? WhatsApp +256 792 085 773
          </a>
          <div className="flex flex-wrap gap-2">
            <a
              href="https://play.google.com/store/apps/details?id=com.innersparkafrica.app&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get the InnerSpark app on Google Play"
              className="inline-flex items-center gap-2 rounded-lg bg-primary-foreground px-3 py-2 text-xs font-semibold text-primary transition-opacity hover:opacity-90"
            >
              Google Play
            </a>
            <Link
              to="/app-coming-soon"
              aria-label="InnerSpark app details"
              className="inline-flex items-center rounded-lg border border-primary-foreground/30 px-3 py-2 text-xs font-semibold transition-colors hover:bg-primary-foreground/10"
            >
              App details
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-primary-foreground/20 px-7 py-5 text-xs text-primary-foreground/75 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-12">
          <p>&copy; {new Date().getFullYear()} InnerSpark Africa. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <LanguageSelector variant="footer" />
            <Link to="/privacy-policy" className="hover:text-primary-foreground">Privacy</Link>
            <Link to="/terms-of-service" className="hover:text-primary-foreground">Terms</Link>
            <Link to="/cookie-policy" className="hover:text-primary-foreground">Cookies</Link>
            <Link to="/account-deletion" className="hover:text-primary-foreground">Account Deletion</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
