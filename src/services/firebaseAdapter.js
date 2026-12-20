import { envConfig } from '../config/env';

/**
 * Modular Firebase Firestore adapter scaffold.
 *
 * Designed for drop-in activation when VITE_BACKEND_ENABLED=true and
 * VITE_BACKEND_PROVIDER=firebase. Never simulates fake database writes.
 */
export async function submitEnquiryToFirebase(payload) {
  if (!envConfig.backendEnabled) {
    throw new Error('Firebase integration is disabled (VITE_BACKEND_ENABLED=false).');
  }

  const { projectId, apiKey } = envConfig.firebase;
  if (!projectId || !apiKey) {
    throw new Error(
      'Firebase configuration is incomplete. Provide VITE_FIREBASE_PROJECT_ID and VITE_FIREBASE_API_KEY in .env.'
    );
  }

  // When ready to integrate Firebase SDK (`npm install firebase`), replace this REST
  // call or initialize `getFirestore()` with `addDoc(collection(db, 'enquiries'), payload)`.
  const firestoreEndpoint = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId
  )}/databases/(default)/documents/enquiries?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(firestoreEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields: {
        bookingRef: { stringValue: payload.bookingRef },
        customerName: { stringValue: payload.customerName },
        customerPhone: { stringValue: payload.customerPhone },
        serviceType: { stringValue: payload.serviceType },
        serviceAddress: { stringValue: payload.serviceAddress },
        serviceDate: { stringValue: payload.serviceDate || '' },
        serviceTime: { stringValue: payload.serviceTime || '' },
        serviceNotes: { stringValue: payload.serviceNotes || '' },
        source: { stringValue: 'web-react' },
        createdAt: { timestampValue: new Date().toISOString() },
      },
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData?.error?.message || `Firebase Firestore rejected the submission (HTTP ${response.status}).`
    );
  }

  return response.json();
}
