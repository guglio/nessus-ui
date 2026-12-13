import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './components/App';
import 'typeface-roboto';

ReactDOM.render(<App />, document.getElementById('root'));

// Earlier builds (Create React App) registered a service worker that cached the
// app. Remove it so returning visitors get the current version.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(registrations => {
    registrations.forEach(registration => registration.unregister());
  });
}
