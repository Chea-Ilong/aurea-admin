import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'

// Disable Developer Tools
const showSmugMessage = () => {
  alert('Nice try, buddy.');
};

document.addEventListener('keydown', (e) => {
  // F12
  if (e.key === 'F12') {
    e.preventDefault();
    showSmugMessage();
  }
  // Ctrl+Shift+I or Cmd+Option+I (Chrome, Edge, Firefox)
  if (e.ctrlKey && e.shiftKey && e.key === 'I') {
    e.preventDefault();
    showSmugMessage();
  }
  // Ctrl+Shift+C or Cmd+Option+C (Element inspector)
  if (e.ctrlKey && e.shiftKey && e.key === 'C') {
    e.preventDefault();
    showSmugMessage();
  }
  // Ctrl+Shift+J or Cmd+Option+J (Console)
  if (e.ctrlKey && e.shiftKey && e.key === 'J') {
    e.preventDefault();
    showSmugMessage();
  }
});

// Disable right-click context menu
document.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  showSmugMessage();
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
