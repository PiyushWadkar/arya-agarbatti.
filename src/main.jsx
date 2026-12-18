import React from 'react';import {createRoot} from 'react-dom/client';import {BrowserRouter} from 'react-router-dom';import App from './App.jsx';import Transitions from './components/Transitions.jsx';
import './styles/main.css';import './styles/nav.css';import './styles/pages.css';
createRoot(document.getElementById('root')).render(<BrowserRouter><Transitions><App/></Transitions></BrowserRouter>);
