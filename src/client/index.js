import { createElement } from 'lwc';
import './global.css';
import App from 'c/app';

const app = createElement('c-app', { is: App });
document.getElementById('main').appendChild(app);
