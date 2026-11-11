import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "dummy-api-key",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "dummy-auth-domain.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "dummy-project-id",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "dummy-bucket.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "1234567890",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:1234567890:web:abc123def456"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

import { collection, getDocs, writeBatch, doc, updateDoc } from 'firebase/firestore';
import { courses } from '../data/courses';

// Map old category names to new official UTS school names
const CATEGORY_MIGRATION_MAP: Record<string, string> = {
  'Engineering & Applied Sciences': 'School of Engineering and Technology',
  'Business & Management': 'School of Business and Technology',
  'Built Environment & Design': 'School of Built Environment',
  'Computing & Digital Media': 'School of Computing and Creative Media'
};

/**
 * Migrates old category names in Firestore to the official UTS school names.
 * Safe to call multiple times — only updates documents with old category values.
 */
export const migrateCourseCategoriesInFirestore = async () => {
  try {
    const coursesCol = collection(db, 'courses');
    const snapshot = await getDocs(coursesCol);
    const batch = writeBatch(db);
    let updateCount = 0;
    snapshot.docs.forEach(docSnap => {
      const data = docSnap.data();
      const oldCategory = data.category as string;
      if (CATEGORY_MIGRATION_MAP[oldCategory]) {
        batch.update(docSnap.ref, { category: CATEGORY_MIGRATION_MAP[oldCategory] });
        updateCount++;
      }
    });
    if (updateCount > 0) {
      await batch.commit();
      console.log(`Migrated ${updateCount} course categories to new school names.`);
    }
  } catch (error) {
    console.error('Error migrating course categories:', error);
  }
};

export const seedCoursesToFirestore = async () => {
  try {
    const coursesCol = collection(db, 'courses');
    const snapshot = await getDocs(coursesCol);
    if (snapshot.empty) {
      console.log('Seeding courses to Firestore...');
      const batch = writeBatch(db);
      courses.forEach((course) => {
        // We generate a new doc ref for each course
        const docRef = doc(coursesCol); 
        batch.set(docRef, course);
      });
      await batch.commit();
      console.log('Courses seeded successfully!');
    } else {
      // Migrate any old category names
      await migrateCourseCategoriesInFirestore();
    }
  } catch (error) {
    console.error('Error seeding courses:', error);
  }
};
