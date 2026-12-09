import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Cookie } from 'lucide-react';

/*
 * Cookie consent, as promised in Terms 11.13 and Privacy Policy 3.3:
 * analytics (GA4) and marketing (Meta Pixel) cookies load only after Accept.
 * The loader itself, window.btLoadTracking, lives in index.html.
 */

const KEY = 'bt-cookie-consent';
const OPEN_EVENT = 'bt:cookie-settings';

declare global {
  interface Window { btLoadTracking?: () => void; btTrackingLoaded?: boolean }
}

/** Reopen the cookie banner (footer "Cookie settings") */
export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_EVENT));

// Remove analytics and marketing cookies already set on this site
const clearTrackingCookies = () => {
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  document.cookie.split(';').map(c => c.split('=')[0].trim())
    .filter(name => /^(_ga|_gid|_gat|_fbp|_fbc)/.test(name))
    .forEach(name => domains.forEach(d => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ''}`;
    }));
};

export const CookieBanner = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try { if (!localStorage.getItem(KEY)) setOpen(true); } catch { setOpen(true); }
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  const choose = (choice: 'accepted' | 'rejected') => {
    try { localStorage.setItem(KEY, choice); } catch { /* storage blocked: ask again next visit */ }
    setOpen(false);
    if (choice === 'accepted') window.btLoadTracking?.();
    else if (window.btTrackingLoaded) {
      // Trackers already running from an earlier Accept: clear them and reload without them
      clearTrackingCookies();
      window.location.reload();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog" aria-live="polite" aria-label="Cookie consent"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed z-[60] bottom-4 left-4 right-4 sm:right-auto sm:max-w-[420px] rounded-2xl bg-navy-dark text-white p-6 shadow-2xl shadow-navy-dark/40 ring-1 ring-white/10"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-9 h-9 rounded-lg bg-white/[0.07] flex items-center justify-center shrink-0">
              <Cookie size={18} className="text-brand-orange" />
            </span>
            <p className="font-bold text-lg">We use cookies</p>
          </div>
          <p className="text-sm text-white/65 leading-relaxed mb-5">
            We use essential cookies to run this website. With your consent, we also use analytics and marketing cookies to understand how the site is used. See our{' '}
            <Link to="/privacy-policy" className="font-semibold text-white underline decoration-brand-orange/60 underline-offset-[3px] hover:decoration-brand-orange">Privacy Policy</Link>.
          </p>
          <div className="flex gap-3">
            <button type="button" onClick={() => choose('rejected')}
              className="flex-1 px-5 py-3 rounded-xl bg-white/[0.07] hover:bg-white/[0.14] text-white font-bold text-sm transition-colors">
              Reject
            </button>
            <button type="button" onClick={() => choose('accepted')}
              className="flex-1 px-5 py-3 rounded-xl bg-brand-orange hover:bg-brand-orange-dark text-white font-bold text-sm transition-colors">
              Accept
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/** One line under a form's submit button. Links open in a new tab so the form is not lost. */
export const FormConsentNote = ({ className = '' }: { className?: string }) => {
  const cls = 'font-semibold text-navy underline decoration-gray-300 underline-offset-2 hover:decoration-brand-orange';
  return (
    <p className={`text-center text-[13px] leading-relaxed text-gray-500 ${className}`}>
      By submitting, you agree to our{' '}
      <a href="/terms-and-conditions" target="_blank" rel="noopener" className={cls}>Terms and Conditions</a>
      {' '}and{' '}
      <a href="/privacy-policy" target="_blank" rel="noopener" className={cls}>Privacy Policy</a>.
    </p>
  );
};
