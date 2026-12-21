import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyDkHmV0Yy6oIfk0HKPK1XnCRgqXbarx1Mo',
  authDomain: 'treetrack-27448.firebaseapp.com',
  databaseURL: 'https://treetrack-27448-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId: 'treetrack-27448',
  storageBucket: 'treetrack-27448.firebasestorage.app',
  messagingSenderId: '963460492323',
  appId: '1:963460492323:web:cb1118dbb6051929b59596',
  measurementId: 'G-9QN6DKMQXQ',
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
