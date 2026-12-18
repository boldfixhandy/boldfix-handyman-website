import { renderToString } from 'react-dom/server';
import App from './App.tsx';

export function renderRouteHtml(route: string): string {
  return renderToString(<App initialRoute={route} />);
}
