import React from 'react';
import ReactDOM from 'react-dom/client';
import { ExtensionPopup } from '../extension/popup/Popup';
import './index.css';

const rootEl = document.getElementById('popup-root');
if (rootEl) {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <ExtensionPopup />
    </React.StrictMode>
  );
}
