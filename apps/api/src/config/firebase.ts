import * as admin from 'firebase-admin';
import path from 'path';
import fs from 'fs';

// This function handles the initialization logic.
const initializeFirebaseApp = (): admin.app.App => {
    try {
        if (admin.apps.length > 0 && admin.apps[0]) {
            return admin.apps[0];
        }

        const serviceAccountPath = path.resolve(__dirname, '..', '..', 'serviceAccountKey.json');

        // Better error handling for file reading
        if (!fs.existsSync(serviceAccountPath)) {
            throw new Error(`Could not find 'serviceAccountKey.json' at the expected path: ${serviceAccountPath}`);
        }

        const serviceAccountRaw = fs.readFileSync(serviceAccountPath, 'utf8');
        let serviceAccount;

        try {
            serviceAccount = JSON.parse(serviceAccountRaw);
        } catch (parseError) {
            throw new Error('Failed to parse serviceAccountKey.json. Check if it\'s valid JSON.');
        }

        // Verify required fields
        const requiredFields = ['project_id', 'private_key', 'client_email'];
        for (const field of requiredFields) {
            if (!serviceAccount[field]) {
                throw new Error(`Service account is missing required field: ${field}`);
            }
        }

        // Clean up private key (remove newlines if any)
        if (serviceAccount.private_key) {
            serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
        }

        const app = admin.initializeApp({
            credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
            // Explicitly set project ID and other config
            projectId: serviceAccount.project_id,
            databaseURL: `https://${serviceAccount.project_id}.firebaseio.com`
        });

        console.log('Firebase Admin SDK initialized successfully');
        console.log('Project ID:', serviceAccount.project_id);

        return app;

    } catch (error: any) {
        console.error('FATAL: Could not initialize Firebase Admin SDK.');
        console.error('Error details:', error.message);
        console.error('Stack:', error.stack);
        throw error;
    }
};

const app = initializeFirebaseApp();

export const db = admin.firestore(app);
export const auth = admin.auth(app);

// Prevent Firestore from rejecting undefined fields in objects
try {
    // @ts-ignore
    db.settings({ ignoreUndefinedProperties: true });
} catch { }