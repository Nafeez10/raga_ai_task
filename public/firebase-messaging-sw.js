importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyCD3lovXXuD1lZFPjIrQm4TZcw2P4ImR9k',
  authDomain: 'health-view-dashboard.firebaseapp.com',
  projectId: 'health-view-dashboard',
  storageBucket: 'health-view-dashboard.firebasestorage.app',
  messagingSenderId: '876451989013',
  appId: '1:876451989013:web:33623696c878033e1bb01c',
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const { title = 'Health View', body = '' } = payload.notification ?? {};
  self.registration.showNotification(title, {
    body,
    icon: '/favicon.ico',
  });
});
