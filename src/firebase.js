import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth/cordova";
import { getAuth } from "firebase/auth/web-extension";
import { addDoc, getFirestore,  } from "firebase/firestore/lite";
import { toast } from "react-toastify";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBKk2q8f4r3MFtSj5KH2DzN_jrNjAMfvFQ",
    authDomain: "netflix-clone-6a79b.firebaseapp.com",
    projectId: "netflix-clone-6a79b",
    storageBucket: "netflix-clone-6a79b.firebasestorage.app",
    messagingSenderId: "635733884739",
    appId: "1:635733884739:web:493d021730d5b97b2db9f6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
const signup = async (name,email,password) =>{
    try {
        const res=await createUserWithEmailAndPassword(auth,email,password);
        const user=res.user;
        await addDoc(collection(db,'user'),{
            uid:user.uid,
            name,
            authProvider:'local',
            email
        })
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '))       
    }
}

const login = async(email,password)=>{
    try {
    await signInWithEmailAndPassword(auth,email,password)
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '))       
    }
}

const logout=()=>{
    signOut(auth)
}

export {auth,db,login,logout,signup}