import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App.tsx';

import './styles/index.css';
import './styles/liquid-glass.css';

const rootElement = document.getElementById('root');
if (rootElement) {
    const app = (
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
    if (rootElement.hasChildNodes()) {
        ReactDOM.hydrateRoot(rootElement, app);
    } else {
        ReactDOM.createRoot(rootElement).render(app);
    }
}
