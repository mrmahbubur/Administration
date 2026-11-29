import firebaseConfig from '../firebase-applet-config.json';

export const FIREBASE_CONFIG = firebaseConfig;
export const FIREBASE_PROJECT_ID = firebaseConfig.projectId;
export const FIRESTORE_DATABASE_ID = firebaseConfig.firestoreDatabaseId;

export const ADMIN_EMAILS: readonly string[] = [
  'mr216873@gmail.com',
  'mrshahinunofficial@gmail.com',
];

export const SITE_CONFIG = {
  appName: 'MRS ADMIN — M R S Multiverse',
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://mrxshahin.blogspot.com',
  allowedExternalProtocols: ['https:', 'http:'] as readonly string[],
};
