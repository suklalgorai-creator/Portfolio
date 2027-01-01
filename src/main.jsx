import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { assetPath } from './utils/assetPath';
import '../css/style.css';

document.documentElement.style.setProperty(
  '--holographic-sphere-url',
  `url("${assetPath('/assets/images/holographic-sphere.jpg')}")`
);

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </StrictMode>
  );
}
