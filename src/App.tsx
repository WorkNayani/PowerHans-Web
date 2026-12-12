import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Zap,
  ShieldCheck,
  Award,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Building2,
  FileCheck2,
  Send,
  Instagram,
  Facebook,
  Menu,
  X,
  ExternalLink,
  Sun,
  Moon,
  Package,
  Star,
} from 'lucide-react';
import {
  SITE_CONFIG,
  SERVICES,
  PRODUCTS,
  GoogleReviewItem,
  GOOGLE_REVIEWS,
  InstagramPostItem,
  INDUSTRIES,
  ServiceItem,
  ProductItem,
  CLIENT_LOGOS,
} from './data/siteConfig';

const accentStyles: Record<ServiceItem['accent'], { badge: string; iconBg: string; border: string }> = {
  sky: {
    badge: 'bg-sky-50 text-sky-700 border-sky-200',
    iconBg: 'bg-sky-600',
    border: 'hover:border-sky-300',
  },
  indigo: {
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    iconBg: 'bg-indigo-600',
    border: 'hover:border-indigo-300',
  },
  amber: {
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
    iconBg: 'bg-amber-500',
    border: 'hover:border-amber-300',
  },
  emerald: {
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    iconBg: 'bg-emerald-600',
    border: 'hover:border-emerald-300',
  },
  violet: {
    badge: 'bg-violet-50 text-violet-700 border-violet-200',
    iconBg: 'bg-violet-600',
    border: 'hover:border-violet-300',
  },
  cyan: {
    badge: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    iconBg: 'bg-cyan-600',
    border: 'hover:border-cyan-300',
  },
};

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('powerhans-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch { /* Use light mode when storage is unavailable. */ }
    return 'light';
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try { localStorage.setItem('powerhans-theme', theme); } catch { /* Theme still works for this visit. */ }
  }, [theme]);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const reduceMotion = useReducedMotion();
  const [liveReviews, setLiveReviews] = useState<GoogleReviewItem[]>([]);
  const [liveRating, setLiveRating] = useState<number | null>(null);
  const [liveReviewCount, setLiveReviewCount] = useState<number | null>(null);
  const [liveInstaPosts, setLiveInstaPosts] = useState<InstagramPostItem[]>([]);
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});
  useEffect(() => {
    CLIENT_LOGOS.forEach((c) => {
      const img = new Image();
      img.src = c.image;
    });
  }, []);
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    company: '',
    service: 'HT Connections',
    village: '',
    address: '',
    message: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let target = window.scrollY;
    let previousTime = 0;
    const cancel = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      target = window.scrollY;
    };
    const animate = (time: number) => {
      const elapsed = previousTime ? Math.min(time - previousTime, 50) : 16;
      previousTime = time;
      const current = window.scrollY;
      const distance = target - current;
      if (Math.abs(distance) < 0.5) {
        window.scrollTo({ top: target, behavior: 'instant' });
        frame = 0;
        previousTime = 0;
        return;
      }
      window.scrollTo({ top: current + distance * (1 - Math.exp(-elapsed / 110)), behavior: 'instant' });
      frame = requestAnimationFrame(animate);
    };
    const onWheel = (event: WheelEvent) => {
      if (media.matches || event.ctrlKey || event.metaKey || event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY || document.body.style.overflow === 'hidden') return;
      let element = event.target instanceof Element ? event.target : null;
      while (element && element !== document.body) {
        const style = getComputedStyle(element);
        if (/(auto|scroll)/.test(style.overflowY) && element.scrollHeight > element.clientHeight &&
          ((event.deltaY < 0 && element.scrollTop > 0) || (event.deltaY > 0 && element.scrollTop + element.clientHeight < element.scrollHeight - 1))) return;
        element = element.parentElement;
      }
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (!frame) target = window.scrollY;
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
      const next = Math.max(0, Math.min(max, target + delta));
      if (next === target) return;
      event.preventDefault();
      target = next;
      if (!frame) frame = requestAnimationFrame(animate);
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', cancel, { passive: true });
    window.addEventListener('pointerdown', cancel, { passive: true });
    window.addEventListener('keydown', cancel);
    media.addEventListener('change', cancel);
    return () => {
      cancel();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', cancel);
      window.removeEventListener('pointerdown', cancel);
      window.removeEventListener('keydown', cancel);
      media.removeEventListener('change', cancel);
    };
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('.site-shell section'));
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > viewportHeight) return;
        const progress = (viewportHeight / 2 - (rect.top + rect.height / 2)) / (viewportHeight + rect.height);
        section.style.setProperty('--scene-shift', `${Math.max(-1, Math.min(1, progress * 2)) * 11}%`);
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const syncMotion = () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) { cancelAnimationFrame(frame); frame = 0; }
      sections.forEach(section => section.style.removeProperty('--scene-shift'));
      if (!media.matches) {
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        schedule();
      }
    };
    syncMotion();
    media.addEventListener('change', syncMotion);
    return () => {
      media.removeEventListener('change', syncMotion);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
      sections.forEach(section => section.style.removeProperty('--scene-shift'));
    };
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const headings = document.querySelectorAll<HTMLElement>('.site-shell section:not(#top) h2');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-heading-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    headings.forEach(heading => observer.observe(heading));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedProduct) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeButton = document.getElementById('product-drawer-close');
    closeButton?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProduct(null);
      if (event.key === 'Tab') {
        const drawer = document.getElementById('product-drawer');
        const focusable = drawer?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.style.overflow = previousOverflow; previousFocus?.focus(); };
  }, [selectedProduct]);

  const normalizeIndianPhone = (raw: string) => {
    const digits = raw.replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
    if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
    return digits;
  };

  // Fetch Live Instagram 6 Latest Posts if VITE_INSTAGRAM_TOKEN is configured
  useEffect(() => {
    const token = SITE_CONFIG.instagramAccessToken;
    if (!token) return;
    fetch(
      `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=6&access_token=${encodeURIComponent(token)}`
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.data && Array.isArray(data.data) && data.data.length > 0) {
          setLiveInstaPosts(
            data.data.slice(0, 6).map((p: any, idx: number) => ({
              id: p.id || `ig-live-${idx}`,
              tag: p.media_type === 'VIDEO' ? 'Reel / Video' : 'Instagram',
              title: (p.caption || 'Powerhans Electricals Update').split('\n')[0].slice(0, 48),
              caption: (p.caption || '').slice(0, 120),
              dateLabel: p.timestamp ? new Date(p.timestamp).toLocaleDateString('en-IN') : 'Live',
              postUrl: p.permalink || SITE_CONFIG.instagramUrl,
              mediaUrl: p.media_type === 'VIDEO' ? p.thumbnail_url || p.media_url : p.media_url,
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  // Fetch Live Google Reviews if VITE_GOOGLE_REVIEWS_ENDPOINT is configured
  useEffect(() => {
    const endpoint = SITE_CONFIG.googleReviewsEndpoint;
    if (!endpoint) return;
    fetch(endpoint)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.rating) setLiveRating(Number(data.rating));
        if (data?.user_ratings_total) setLiveReviewCount(Number(data.user_ratings_total));
        if (Array.isArray(data?.reviews) && data.reviews.length > 0) {
          setLiveReviews(
            data.reviews.slice(0, 6).map((r: any, idx: number) => ({
              id: `grev-${idx}`,
              author: r.author_name || 'Google Reviewer',
              roleOrCompany: r.relative_time_description || 'Google Review',
              rating: Number(r.rating) || 5,
              dateLabel: r.relative_time_description || 'Google',
              comment: r.text || '',
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const errors: Record<string, string> = {};
    if (formState.name.trim().length < 2) {
      errors.name = 'Please enter your full name (min 2 characters).';
    }
    const cleanPhone = normalizeIndianPhone(formState.phone);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      errors.phone = 'Enter a valid 10-digit Indian mobile number (starting with 6-9).';
    }

    setFormErrors(errors);
    setApiError('');
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    let crmSaved = false;
    try {
      const res = await fetch(`${SITE_CONFIG.crmApiBaseUrl}/api/public/inquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formState.name.trim(),
          phone: cleanPhone,
          company: formState.company.trim(),
          service: formState.service,
          village: formState.village.trim(),
          address: formState.address.trim(),
          message: formState.message.trim(),
        }),
      });
      if (!res.ok) throw new Error("Inquiry could not be saved");
      crmSaved = true;
    } catch {
      setApiError("We could not save your inquiry. Please send the prepared WhatsApp message or call us.");
    } finally {
      setSubmitting(false);
    }

    const text = [
      `Hello Powerhans Electricals,`,
      `Name: ${formState.name.trim()}`,
      `Phone: ${cleanPhone}`,
      formState.company.trim() ? `Company / Firm: ${formState.company.trim()}` : '',
      `Service Needed: ${formState.service}`,
      formState.village.trim() ? `Area: ${formState.village.trim()}` : '',
      formState.address.trim() ? `Site Address: ${formState.address.trim()}` : '',
      formState.message.trim() ? `Details: ${formState.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitted(crmSaved);
    const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const reviewsToShow = liveReviews.length > 0 ? liveReviews : GOOGLE_REVIEWS;

  return (
    <div className="site-shell min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <span className="brand-logo-wrap">
              <img
                src="/logo-icon.png"
                alt={SITE_CONFIG.brandName}
                className="w-9 h-9 rounded-xl object-contain bg-sky-50 p-1 border border-sky-100"
              />
              <span aria-label="Registered trademark" className="brand-registered">®</span>
            </span>
            <div>
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 block leading-none">
                {SITE_CONFIG.brandName}<span aria-hidden="true" className="wordmark-registered">®</span>
              </span>
              <span className="text-[10px] font-semibold text-sky-600 tracking-wider uppercase block mt-0.5">
                Electrical &amp; Subsidy Consultancy
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#services" className="hover:text-sky-600 transition-colors">Services</a>
            <a href="#products" className="hover:text-sky-600 transition-colors">Products</a>
            <a href="#clients" className="hover:text-sky-600 transition-colors">Clients</a>
            <a href="#reviews" className="hover:text-sky-600 transition-colors">Reviews</a>
            <a href="#reviews" className="hover:text-sky-600 transition-colors">Social</a>
            <a href="#contact" className="hover:text-sky-600 transition-colors">Contact</a>
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Powerhans Instagram"
              className="p-2 rounded-lg text-slate-500 hover:text-pink-600 hover:bg-pink-50 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Powerhans Facebook"
              className="p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="ml-1 px-4 py-2 rounded-xl bg-slate-900 hover:bg-sky-600 text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm"
            >
              Send Inquiry
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex items-center gap-1">
          <button type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'} className="theme-toggle rounded-xl p-2.5 text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-sky-500">{theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}</button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-700 py-1">Services</a>
            <a href="#products" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-700 py-1">Products</a>
            <a href="#clients" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-700 py-1">Clients</a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-700 py-1">Google Reviews</a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-700 py-1">Social</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-700 py-1">Office &amp; Contact</a>
            <div className="pt-2 flex items-center gap-3">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center py-2.5 rounded-xl bg-sky-600 text-white text-xs font-bold"
              >
                Send Project Inquiry
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section id="top" className="hero-panel relative overflow-hidden text-white">
        <div aria-hidden="true" className="hero-grid" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
          <div className="lg:col-span-7">
            <div className="hero-eyebrow"><span className="hero-dot" /> ELECTRICAL SOLUTIONS · SURAT</div>
            <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">Power for <span className="hero-highlight">what comes next.</span></h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">From HT and LT connections to electrical approvals and industrial equipment, Powerhans helps businesses find the right support for their power requirements.</p>
            <p lang="gu" className="mt-4 max-w-xl text-sm leading-6 text-slate-300">ઉદ્યોગો માટે વીજ કનેક્શન, મંજૂરી અને ઇલેક્ટ્રિકલ પ્રોડક્ટ્સ માટે એક જ જગ્યાએ સંપર્ક કરો.</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#contact" className="hero-primary inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold">Discuss your requirement <ArrowRight className="h-4 w-4" /></a><a href="#products" className="hero-secondary inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold">Explore products <ArrowRight className="h-4 w-4" /></a></div>
            <div className="hero-bottom mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6 text-xs font-semibold text-slate-300"><span>HT / LT connections</span><span>Approvals &amp; subsidy</span><span>Industrial equipment</span></div>
          </div>
          <div className="hero-index lg:col-span-5" aria-label="Powerhans services overview">
            <div className="hero-index-heading"><span>OUR EXPERTISE</span><span>SURAT, GUJARAT</span></div>
            <div className="hero-index-list">{[{ number: '01', title: 'Connections', detail: 'HT / LT / Temporary' }, { number: '02', title: 'Approvals', detail: 'DG Set / EI' }, { number: '03', title: 'Equipment', detail: 'Transformer / VCB / HTMC' }, { number: '04', title: 'Energy support', detail: 'Solar / Subsidy / Underground' }].map(item => <div key={item.number} className="hero-index-row"><span className="hero-index-number">{item.number}</span><div><h3>{item.title}</h3><p>{item.detail}</p></div><ArrowRight aria-hidden="true" className="hero-index-arrow" /></div>)}</div>
            <a href="#services" className="hero-index-link">Discover our services <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-16 sm:py-24 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-600">Our Core Services</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">
            Electrical solutions, thoughtfully delivered.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Explore electrical connection, approval, underground work and subsidy support for your project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => {
            const style = accentStyles[service.accent];
            return (
              <a
                key={service.id}
                href="#contact"
                onClick={() => setFormState((prev) => ({ ...prev, service: service.title }))}
                aria-label={`Enquire about ${service.title}`}
                className={`glass-panel service-card group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${style.border}`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${style.badge}`}>
                      {service.badge}
                    </span>
                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-xs ${style.iconBg}`}>
                      <Zap className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900">{service.title}</h3>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 group-hover:text-sky-700">
                  Enquire now <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            );
          })}
        </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section id="products" className="py-16 sm:py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-600">Electrical Equipment &amp; Supply</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">
                Equipment for the work ahead.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                Electrical equipment supplied with installation, testing, and DISCOM / CEI coordination support.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-sky-600 text-white text-xs font-bold transition-colors shrink-0 self-start md:self-auto"
            >
              <Package className="w-4 h-4" />
              Request Product Quote
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map((product, index) => (
              <button type="button" key={product.id} onClick={() => setSelectedProduct(product)} className="glass-panel product-card group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600">
                <div role="img" aria-label={`${product.name}, illustrative image`} className="aspect-square bg-slate-100 transition-transform duration-300 group-hover:scale-[1.03]" style={{ backgroundImage: 'url(/products-catalog.png)', backgroundSize: '300% 200%', backgroundPosition: product.imagePosition }} />
                <div className="relative product-card-body p-5">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-sky-700"><span>{product.category}</span><span className="text-slate-400">0{index + 1}</span></div>
                  <h3 className="mt-2 text-lg font-extrabold text-slate-900">{product.name}</h3>
                  <p className="mt-2 text-sm text-slate-600">{product.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-sky-700">View details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </button>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500">Product images are illustrative. Models and specifications are confirmed on enquiry.</p>
        </div>
      </section>

      {/* WHY POWERHANS & INDUSTRIES */}
      <section id="why-us" className="py-16 sm:py-24 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600">Why Choose Powerhans</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Practical expertise. Clear support.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Electrical approvals involve multiple departments — DISCOM subdivisions, CEI inspectors, electrical testing labs, and subsidy portals. Powerhans coordinates all of them under one roof.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Statutory Compliance Support',
                  desc: 'Accurate filings, drawings, and CEI safety clearances.',
                },
                {
                  icon: FileCheck2,
                  title: 'Transparent Stage Tracking',
                  desc: 'Clear updates at every stage from App Date to TR Release.',
                },
                {
                  icon: Award,
                  title: 'Subsidy Expertise',
                  desc: 'Smooth transition from connection release to subsidy approval.',
                },
                {
                  icon: Building2,
                  title: 'Industrial Focus',
                  desc: 'Deep experience with textile, GIDC & commercial power needs.',
                },
              ].map((feat) => (
                <div key={feat.title} className="glass-panel bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
                  <feat.icon className="w-5 h-5 text-sky-600 mb-2" />
                  <h3 className="text-sm font-bold text-slate-900">{feat.title}</h3>
                  <p className="text-xs text-slate-600 mt-1">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-sky-600">Sectors We Serve</span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                Trusted Across Industrial &amp; Commercial Sectors
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {INDUSTRIES.map((ind) => (
                <div
                  key={ind}
                  className="glass-inset flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm font-bold text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                  {ind}
                </div>
              ))}
            </div>
            <div className="glass-inset p-4 rounded-xl bg-sky-50 border border-sky-200 text-xs sm:text-sm text-sky-900 font-medium">
              Need an urgent load assessment or subsidy inquiry for your upcoming unit? Reach out to our team below.
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* CLIENT LOGOS SECTION */}
      <section id="clients" className="client-logos-section border-y border-slate-200 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600">Client network</span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Powering trusted businesses.</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">A selection of businesses and institutions supported by Powerhans for dependable electrical solutions.</p>
          </div>
          <div className="client-logo-marquee mt-10" aria-label="Powerhans client logos">
            <div className="client-logo-track">
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, index) => (
                <div key={`${client.image}-${index}`} className="client-logo-card" title={client.name}>
                  {failedLogos[client.image] ? (
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 text-center px-2">
                      {client.name}
                    </span>
                  ) : (
                    <img
                      src={client.image}
                      alt={index < CLIENT_LOGOS.length ? `${client.name} logo` : ''}
                      aria-hidden={index >= CLIENT_LOGOS.length}
                      loading="eager"
                      decoding="async"
                      onError={() => setFailedLogos((prev) => ({ ...prev, [client.image]: true }))}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
          <p className="mt-7 text-center text-xs text-slate-500">Client logos are shown for representation of supported projects and partnerships.</p>
        </div>
      </section>

      {/* GOOGLE REVIEWS SECTION */}
      <section id="reviews" className="py-16 sm:py-24 bg-slate-100/70 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="trust-social-layout">
          <div className="trust-reviews-column">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-sky-600">Client Trust</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">
                Google Reviews &amp; Client Feedback
              </h2>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <span className="trust-rating-badge"><Star className="h-4 w-4 fill-current" /> {liveRating !== null ? liveRating.toFixed(1) : SITE_CONFIG.googleRating.toFixed(1)}</span>
                <div className="flex items-center gap-0.5 text-amber-500">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-bold text-slate-700">
                  {liveReviewCount ?? SITE_CONFIG.googleReviewCount} Google reviews • Surat, Gujarat
                </span>
              </div>
            </div>
            <a
              href={SITE_CONFIG.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold shadow-xs transition-colors shrink-0 self-start md:self-auto"
            >
              View Google Reviews
              <ExternalLink className="w-3.5 h-3.5 text-sky-600" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviewsToShow.map((rev) => (
              <div key={rev.id} className="glass-panel bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">{rev.dateLabel}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">“{rev.comment}”</p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <div className="text-xs font-extrabold text-slate-900">{rev.author}</div>
                  <div className="text-[11px] font-semibold text-sky-600">{rev.roleOrCompany}</div>
                </div>
              </div>
            ))}
          </div>
          </div>
          <aside className="trust-social-card glass-panel rounded-2xl border border-slate-200 p-6 sm:p-8">
            <span className="text-xs font-bold uppercase tracking-widest text-pink-600">Stay connected</span>
            <h3 className="mt-2 text-2xl font-extrabold text-slate-900">Follow Powerhans online.</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">See project updates, electrical insights and new work from our team across social platforms.</p>
            <div className="mt-7 space-y-3">
              <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" className="social-action social-action-instagram">
                <Instagram className="h-5 w-5" />
                <span><strong>Instagram</strong><small>{SITE_CONFIG.instagramHandle}</small></span>
                <ExternalLink className="ml-auto h-4 w-4" />
              </a>
              <a href={SITE_CONFIG.facebookUrl} target="_blank" rel="noopener noreferrer" className="social-action social-action-facebook">
                <Facebook className="h-5 w-5" />
                <span><strong>Facebook</strong><small>Powerhans Electricals</small></span>
                <ExternalLink className="ml-auto h-4 w-4" />
              </a>
            </div>
          </aside>
          </div>
        </div>
      </section>

      {/* INSTAGRAM 6 LATEST POSTS SECTION */}
      <section id="instagram" className="hidden py-16 sm:py-24 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-pink-600">Latest Updates</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">
              From Our Instagram ({SITE_CONFIG.instagramHandle})
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Follow our Instagram page for Powerhans updates.
            </p>
          </div>
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-rose-500 hover:opacity-95 text-white text-xs font-bold shadow-sm transition-opacity shrink-0 self-start md:self-auto"
          >
            <Instagram className="w-4 h-4" />
            Follow {SITE_CONFIG.instagramHandle}
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {liveInstaPosts.map((post, idx) => (
            <a
              key={post.id}
              href={post.postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel group bg-white rounded-2xl border border-slate-200 hover:border-pink-300 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              {post.mediaUrl ? (
                <div className="h-48 w-full overflow-hidden bg-slate-900 relative">
                  <img
                    src={post.mediaUrl}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/75 text-white text-[10px] font-bold uppercase tracking-wider">
                    {post.tag}
                  </span>
                </div>
              ) : (
                <div className="h-36 bg-gradient-to-br from-[#0B1220] via-slate-800 to-sky-900 p-5 flex flex-col justify-between relative overflow-hidden">
                  <div className="flex items-center justify-between relative z-10">
                    <span className="px-2.5 py-1 rounded-full bg-white/15 text-white text-[10px] font-bold uppercase tracking-wider">
                      {post.tag}
                    </span>
                    <span className="text-[10px] font-mono text-sky-300 font-bold">#{idx + 1}</span>
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-sm font-extrabold text-white group-hover:text-sky-300 transition-colors">
                      {post.title}
                    </h3>
                  </div>
                </div>
              )}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <p className="text-xs text-slate-600 leading-relaxed">{post.caption}</p>
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-pink-600">
                  <span className="flex items-center gap-1">
                    <Instagram className="w-3.5 h-3.5" />
                    View on Instagram
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </div>
            </a>
          ))}
        </div>
        </div>
      </section>

      {/* OFFICE & CONTACT SECTION */}
      <section id="contact" className="py-16 sm:py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Office Info */}
            <div className="lg:col-span-12">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-600">Visit or Contact Us</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                Powerhans Office &amp; Direct Support
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Connect with our consultancy desk for new connections, load enhancement, or industrial subsidy guidance.
              </p>
            </div>
            <div className="lg:col-span-5 space-y-6">

              <div className="space-y-4">
                <div className="glass-panel flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <MapPin className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Office Location</div>
                    <div className="text-sm font-semibold text-slate-900 mt-0.5">{SITE_CONFIG.officeAddress}</div>
                    <a
                      href={SITE_CONFIG.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:underline mt-1.5"
                    >
                      Open in Google Maps
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="glass-panel flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <Phone className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Phone / WhatsApp</div>
                    <a
                      href={SITE_CONFIG.telHref}
                      className="text-sm font-semibold text-slate-900 hover:text-sky-600 mt-0.5 block"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="glass-panel flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <Mail className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Email</div>
                    <a href={`mailto:${SITE_CONFIG.email}`} className="text-sm font-semibold text-slate-900 mt-0.5 hover:text-sky-600">{SITE_CONFIG.email}</a>
                  </div>
                </div>

                <div className="glass-panel flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <Clock className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Office Hours</div>
                    <div className="text-sm font-semibold text-slate-900 mt-0.5">{SITE_CONFIG.workingHours}</div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xs bg-slate-100 h-56">
                <iframe
                  title="Powerhans Electricals Location"
                  src={SITE_CONFIG.googleMapEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 hover:border-pink-300 hover:bg-pink-50 text-xs font-bold text-slate-700 flex items-center justify-center gap-2 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-pink-600" />
                  Follow on Instagram
                </a>
                <a
                  href={SITE_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50 text-xs font-bold text-slate-700 flex items-center justify-center gap-2 transition-colors"
                >
                  <Facebook className="w-4 h-4 text-blue-600" />
                  Follow on Facebook
                </a>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="glass-panel bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
                <h3 className="text-xl font-extrabold text-slate-900">Send a Project Inquiry</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Share your requirement below and connect with our team directly on WhatsApp.
                </p>

                {submitted && (
                  <div className="mt-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-800 font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    Your inquiry has been received. Please also send the prepared WhatsApp message if the window opens.
                  </div>
                )}

                {apiError && (
                  <div className="mt-4 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-700 font-semibold">
                    {apiError}
                  </div>
                )}

                <form onSubmit={handleInquirySubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rajeshbhai Patel"
                        value={formState.name}
                        onChange={(e) => {
                          setFormState({ ...formState, name: e.target.value });
                          if (formErrors.name) setFormErrors({ ...formErrors, name: '' });
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-sm focus:outline-none ${
                          formErrors.name ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-sky-500'
                        }`}
                      />
                      {formErrors.name && <p className="text-[11px] font-semibold text-rose-600 mt-1">{formErrors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        maxLength={14}
                        placeholder="e.g. 98765 43210"
                        value={formState.phone}
                        onChange={(e) => {
                          setFormState({ ...formState, phone: e.target.value });
                          if (formErrors.phone) setFormErrors({ ...formErrors, phone: '' });
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-sm focus:outline-none ${
                          formErrors.phone ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-sky-500'
                        }`}
                      />
                      {formErrors.phone && <p className="text-[11px] font-semibold text-rose-600 mt-1">{formErrors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Company / Firm Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Shreeji Textiles"
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Service Required</label>
                      <select
                        value={formState.service}
                        onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-sky-500"
                      >
                        {PRODUCTS.map((product) => <option key={product.id} value={product.name}>{product.name}</option>)}
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Area</label>
                      <input
                        type="text"
                        placeholder="e.g. Kim, Pipodara, Mota Varachha"
                        value={formState.village}
                        onChange={(e) => setFormState({ ...formState, village: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Site / Client Address</label>
                      <input
                        type="text"
                        placeholder="e.g. Plot No. 12, Sachin GIDC"
                        value={formState.address}
                        onChange={(e) => setFormState({ ...formState, address: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Requirement Details (KW / KVA / Notes)</label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about your required load, new connection, or subsidy inquiry..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-sky-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white font-extrabold text-sm transition-colors flex items-center justify-center gap-2 shadow-md shadow-sky-600/20 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    {submitting ? 'Submitting Inquiry...' : 'Send Inquiry on WhatsApp'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="fixed bottom-0 inset-x-0 z-40 flex gap-2 border-t border-slate-200 bg-white p-3 shadow-lg md:hidden">
        <a href={SITE_CONFIG.telHref} className="flex-1 rounded-xl bg-slate-900 py-3 text-center text-sm font-bold text-white">Call</a>
        <a href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-xl bg-emerald-700 py-3 text-center text-sm font-bold text-white">WhatsApp</a>
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-end justify-center">
            <motion.div className="absolute inset-0 bg-slate-950/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={() => setSelectedProduct(null)} aria-hidden="true" />
            <motion.aside id="product-drawer" role="dialog" aria-modal="true" aria-labelledby="product-drawer-title"
              initial={reduceMotion ? { opacity: 0 } : { y: '100%' }} animate={reduceMotion ? { opacity: 1 } : { y: 0 }} exit={reduceMotion ? { opacity: 0 } : { y: '100%' }} transition={{ duration: reduceMotion ? 0.15 : 0.32, ease: 'easeOut' }}
              className="glass-panel relative flex max-h-[90vh] max-h-[90dvh] w-[94%] max-w-6xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:w-[90%]">
              <div className="shrink-0 border-b border-slate-200 px-5 pb-3 pt-3 sm:px-8">
                <div aria-hidden="true" className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-300" />
                <div className="flex items-center justify-between gap-4"><span className="text-xs font-bold uppercase tracking-widest text-sky-700">Product details</span><button id="product-drawer-close" type="button" onClick={() => setSelectedProduct(null)} aria-label="Close product details" className="rounded-full p-2 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-sky-600"><X className="h-5 w-5" /></button></div>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                <div className="grid items-start gap-5 p-5 sm:gap-8 sm:p-8 md:grid-cols-2">
                  <div role="img" aria-label={`${selectedProduct.name}, illustrative image`} className="mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl bg-slate-100" style={{ backgroundImage: 'url(/products-catalog.png)', backgroundSize: '300% 200%', backgroundPosition: selectedProduct.imagePosition }} />
                  <div className="space-y-5"><div><p className="text-xs font-bold uppercase tracking-wider text-sky-700">{selectedProduct.category}</p><h2 id="product-drawer-title" className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">{selectedProduct.name}</h2><p className="mt-3 leading-relaxed text-slate-600">{selectedProduct.description}</p></div>
                    <div className="glass-inset rounded-2xl border border-sky-100 bg-sky-50 p-5"><h3 className="font-bold text-slate-900">Tell us what you need</h3><p className="mt-1 text-sm text-slate-600">Share these details for a suitable quotation:</p><ul className="mt-4 space-y-3">{selectedProduct.features.map(feature => <li key={feature} className="flex gap-2 text-sm text-slate-700"><CheckCircle2 className="h-4 w-4 shrink-0 text-sky-600" />{feature}</li>)}</ul></div>
                    <p className="text-xs text-slate-500">Illustrative image. Availability and specifications are confirmed on enquiry.</p>
                  </div>
                </div>
              </div>
              <div className="glass-drawer-footer shrink-0 border-t border-slate-200 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8"><a href="#contact" onClick={() => { setFormState(prev => ({ ...prev, service: selectedProduct.name })); setSelectedProduct(null); }} className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3.5 text-sm font-bold text-white hover:bg-sky-700 sm:ml-auto sm:w-auto">Enquire about {selectedProduct.name}<ArrowRight className="h-4 w-4" /></a></div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="bg-[#0B1220] text-slate-400 py-10 pb-24 md:pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img src="/logo-icon.png" alt={SITE_CONFIG.brandName} className="w-7 h-7 rounded-lg bg-white/10 p-1" />
            <span className="text-sm font-bold text-white">{SITE_CONFIG.brandName}</span>
          </div>
          <p className="text-xs text-center">
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Instagram
            </a>
            <a href={SITE_CONFIG.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Facebook
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
