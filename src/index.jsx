import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import pkg from '../package.json';
import { loadLang } from './i18n-gen';
import './assets/uis-colors.css';
import './assets/uis-app.css';
import './assets/uis-fld-labelled.css';
import './assets/uis-listview.css';

// ⚠ the active language chunk is awaited BEFORE the first render, so a non-English
// user never sees a flash of English. `.finally` (not `.then`) so a failed or unknown language
// still renders, in English. src/i18n-gen/ is GENERATED — see scripts/i18n-split.mjs.
const root = ReactDOM.createRoot(document.getElementById('root'));
loadLang(localStorage.getItem(`${pkg.storagePrefix}-lang`) || 'en')
  .finally(() => root.render(<App />));
