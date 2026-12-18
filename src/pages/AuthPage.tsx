import { useEffect, useState } from 'react';
import { Check, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { signInWithGoogle } from '../lib/firebase.ts';

export function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const { authUser, authReady, navigate, t } = useApp();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (authReady && authUser) {
      navigate('/portal');
    }
  }, [authReady, authUser, navigate]);

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      await signInWithGoogle();
      navigate('/portal');
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      setError(msg.includes('popup-closed') ? t.authPage.popupClosedErr : t.authPage.genericErr);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[540px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
      <div className="rounded-3xl bg-white border border-[#0F1B2D]/12 p-8 sm:p-10 space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wide text-[#B45309]">
            {mode === 'login' ? t.authPage.loginEyebrow : t.authPage.registerEyebrow}
          </p>
          <h1 className="font-serif text-3xl text-[#0F1B2D]">
            {mode === 'login' ? t.authPage.loginTitle : t.authPage.registerTitle}
          </h1>
          <p className="text-sm text-[#0F1B2D]/75 leading-relaxed">{t.authPage.sub}</p>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800"
          >
            {error}
          </div>
        )}

        <button
          type="button"
          disabled={loading}
          onClick={handleGoogleSignIn}
          className="w-full h-12 rounded-full bg-[#0B1F3A] text-white hover:bg-[#15325B] text-sm font-semibold transition-colors disabled:opacity-60 flex items-center justify-center gap-2.5"
        >
          <span>
            {loading
              ? t.authPage.connecting
              : mode === 'login'
                ? t.authPage.continueGoogle
                : t.authPage.registerGoogle}
          </span>
        </button>

        <div className="pt-4 border-t border-[#0F1B2D]/10 space-y-2.5 text-xs text-[#0F1B2D]/75">
          {t.authPage.bullets.map((item) => (
            <div key={item} className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#0B1F3A] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2 text-xs text-[#0F1B2D]/65">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0B1F3A]" aria-hidden="true" />
            <span>{t.authPage.protectedLabel}</span>
          </span>
          <button
            type="button"
            onClick={() => navigate(mode === 'login' ? '/register' : '/login')}
            className="font-semibold text-[#0B1F3A] hover:underline"
          >
            {mode === 'login' ? t.authPage.toRegister : t.authPage.toLogin}
          </button>
        </div>
      </div>
    </div>
  );
}
