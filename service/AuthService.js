import firebase from "firebase/compat/app";
import "firebase/compat/auth";

export const AuthService = {
  loginWithGoogle: async () => {
    const provider = new firebase.auth.GoogleAuthProvider()
    try {
      const userCredential = await firebase.auth().singWithPopup(provider)
      return {
        user: userCredential,
      };
    } catch (e) {
      return {
        error: e.message,
      };
    }
  },
  logout: async () => {
    await firebase.auth().signOut();
  },
}