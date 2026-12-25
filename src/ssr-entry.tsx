import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import { AMHARIC_LOCALE_BUNDLE } from './data/amharicLocale.ts';
import { stripLangPrefix } from './utils/wpRuntime.ts';

export function renderRouteHtml(route: string): string {
  const isAm = stripLangPrefix(route).lang === 'am';
  return renderToString(
    <App initialRoute={route} initialAmLocale={isAm ? AMHARIC_LOCALE_BUNDLE : null} />,
  );
}
