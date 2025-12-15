import firebase from "firebase/compat/app"; 
import "firebase/compat/auth"; 
import "firebase/compat/firestore"; 
import "firebase/compat/database"; 
firebase.initializeApp({ 
apiKey: "AIzaSyD2wHy29jTCIeoluzTmiD-_-eS4heyJQ0Q",
	authDomain: "case-based-learning-app-2b.firebaseapp.com",
	databaseURL: "https://case-based-learning-app-2b-default-rtdb.asia-southeast1.firebasedatabase.app",
	projectId: "case-based-learning-app-2b",
	storageBucket: "case-based-learning-app-2b.firebasestorage.app",
	messagingSenderId: "865761895286",
	appId: "1:865761895286:web:46994ffa9854063acb1057"
}); 

const FIREBASE = firebase;
export default FIREBASE; 