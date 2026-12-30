import { initializeApp } from 'firebase/app';
import * as authSDK from 'firebase/auth';
import * as firestoreSDK from 'firebase/firestore';
import { firebaseConfig } from './firebase-config.js';
import { createCalendarAuth } from './calendar-auth.mjs';
export { openCalendarJournal, reconcile, recordKey, createCloudRecords } from './calendar-sync.mjs';
export async function connect(onAccount) {
  const app=initializeApp(firebaseConfig, "UniversalCalendar");
  const auth=await createCalendarAuth({app,sdk:authSDK,continueUrl:'https://al775837.github.io/UNIVERSAL-PLANNER/',onAccount,remember:true});
  const db=firestoreSDK.getFirestore(app);
  return {auth,db,sdk:firestoreSDK};
}
