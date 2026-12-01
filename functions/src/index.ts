import * as functions from "firebase-functions";
import * as admin from "firebase-admin";

admin.initializeApp();

/**
 * Health check endpoint for Cloud Functions
 */
export const healthCheck = functions.https.onRequest((request, response) => {
  functions.logger.info("Health check initiated!", { structuredData: true });
  response.setHeader("Content-Type", "application/json");
  response.status(200).send(JSON.stringify({ status: "ok", service: "AscendIQ Cloud Functions" }));
});

/**
 * Securely audit user document creations - Background trigger
 * Triggers when a new user document is created and adds a standard welcome log or initial metrics.
 */
export const onUserCreated = functions.firestore
  .document("users/{userId}")
  .onCreate(async (snapshot, context) => {
    const newValue = snapshot.data();
    const userId = context.params.userId;
    
    functions.logger.info(`New candidate registered! UID: ${userId}, Email: ${newValue.email}`);
    
    // Perform any server-directed analytics or CRM sync safely here.
  });
