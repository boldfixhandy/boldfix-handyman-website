import type React from 'react';
import { useApp, type BookingPrefill } from '../context/AppContext.tsx';
import {
  formatBrowserUrl,
  isHashRouting,
  localizeRoute,
} from '../utils/wpRuntime.ts';

const APP_ONLY_PREFIXES = ['/login/', '/register/', '/portal/', '/admin/'];

export interface AppLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  prefill?: BookingPrefill;
  preserveLang?: boolean;
  onNavigate?: () => void;
}

export function AppLink({
  to,
  prefill,
  preserveLang = true,
  onNavigate,
  onClick,
  target,
  children,
  ...rest
}: AppLinkProps) {
  const { navigate, language } = useApp();

  const isAppOnly = APP_ONLY_PREFIXES.some(
    (prefix) => to === prefix || to === prefix.slice(0, -1) || to.startsWith(prefix),
  );
  const targetLang = preserveLang && !isAppOnly ? language : 'en';
  const targetRoute = localizeRoute(to, targetLang);

  const hashRouting = typeof window !== 'undefined' ? isHashRouting() : false;
  const href = formatBrowserUrl(targetRoute, {
    hashRouting,
    pathname: typeof window !== 'undefined' ? window.location.pathname : '/',
    search: '',
  });

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      (target && target !== '_self')
    ) {
      return;
    }
    e.preventDefault();
    onNavigate?.();
    navigate(targetRoute, prefill);
  };

  return (
    <a href={href} target={target} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
