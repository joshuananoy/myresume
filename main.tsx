import React from 'react';
import ReactDOM from 'react-dom/client';
import { setupIonicReact } from '@ionic/react';
import IonicResumeApp from './App';
import './theme/variables.css';
import './index.css';

setupIonicReact();

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <IonicResumeApp />
  </React.StrictMode>
);