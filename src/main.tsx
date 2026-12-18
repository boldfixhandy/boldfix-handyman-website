import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const mountNode =
  document.getElementById('boldfix-app') || document.getElementById('root');

if (mountNode) {
  if (mountNode.firstElementChild) {
    hydrateRoot(mountNode, <App />);
  } else {
    createRoot(mountNode).render(<App />);
  }
}
