import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

const protectedCssUrl = import.meta.env.VITE_LOBOOTENTIKASI_CSS_URL;
const protectedCssToken = import.meta.env.VITE_LOBOOTENTIKASI_TOKEN;

if (protectedCssUrl && protectedCssToken) {
  fetch(protectedCssUrl, {
    headers: { 'X-Lobootentikasi-Token': protectedCssToken },
    referrerPolicy: 'origin',
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`Lobootentikasi menolak stylesheet (${response.status}).`);
      }

      const stylesheetUrl = URL.createObjectURL(await response.blob());
      const stylesheet = document.createElement('link');
      stylesheet.rel = 'stylesheet';
      stylesheet.href = stylesheetUrl;
      stylesheet.onload = () => URL.revokeObjectURL(stylesheetUrl);
      stylesheet.onerror = () => URL.revokeObjectURL(stylesheetUrl);
      document.head.append(stylesheet);
    })
    .catch((error) => console.error(error));
} else {
  console.error('URL atau token Lobootentikasi belum dikonfigurasi; stylesheet tidak dimuat.');
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
