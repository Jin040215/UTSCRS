import {
  GoogleAuthProvider,
  User,
  getRedirectResult,
  signInWithPopup,
  signInWithRedirect,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './firebase';

const googleProvider = new GoogleAuthProvider();
const inFlightProfileSyncs = new Map<string, Promise<void>>();

/**
 * Best-effort sync of a student's user profile in Firestore.
 * Caught locally so Firestore permission or network issues never block login navigation.
 */
export const ensureUserProfile = (user: User): Promise<void> => {
  const existingSync = inFlightProfileSyncs.get(user.uid);
  if (existingSync) {
    return existingSync;
  }

  const syncPromise = (async () => {
    try {
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        await setDoc(userRef, {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          role: 'student', // Default role for new users
          createdAt: serverTimestamp(),
        });
      }
    } catch (firestoreError) {
      console.warn('Could not sync user profile to Firestore (continuing sign-in):', firestoreError);
    } finally {
      inFlightProfileSyncs.delete(user.uid);
    }
  })();

  inFlightProfileSyncs.set(user.uid, syncPromise);
  return syncPromise;
};

export const signInWithGoogle = async (): Promise<User> => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    // Sync profile in background so slow or blocked Firestore writes cannot stall questionnaire navigation
    void ensureUserProfile(user);

    return user;
  } catch (error) {
    console.error('Error signing in with Google:', error);
    throw error;
  }
};

export const signInWithGoogleRedirect = async (): Promise<void> => {
  await signInWithRedirect(auth, googleProvider);
};

export const checkGoogleRedirectResult = async (): Promise<User | null> => {
  try {
    const result = await getRedirectResult(auth);
    if (result?.user) {
      void ensureUserProfile(result.user);
      return result.user;
    }
    return null;
  } catch (error) {
    console.warn('Error resolving Google redirect sign-in:', error);
    return null;
  }
};
