import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import type { AmharicLocaleBundle } from './data/amharicLocale.ts';
import { stripLangPrefix } from './utils/wpRuntime.ts';
import './index.css';

async function bootstrap() {
  const mountNode =
    document.getElementById('boldfix-app') || document.getElementById('root');
  if (!mountNode) return;

  const isAm = stripLangPrefix(window.location.pathname).lang === 'am';
  let initialAmLocale: AmharicLocaleBundle | null = null;
  if (isAm) {
    const mod = await import('./data/amharicLocale.ts');
    initialAmLocale = mod.AMHARIC_LOCALE_BUNDLE;
  }

  const tree = <App initialAmLocale={initialAmLocale} />;
  if (mountNode.firstElementChild) {
    hydrateRoot(mountNode, tree);
  } else {
    createRoot(mountNode).render(tree);
  }
}

void bootstrap();
