import { Injectable, OnModuleInit } from '@nestjs/common';
import * as admin from 'firebase-admin';
import {FirebaseAuthAdapter} from "../adapters/firebase/firebase-auth.adapter";

@Injectable()
export class FirebaseAdminService implements OnModuleInit {
    constructor(private readonly firebaseAuthAdapter: FirebaseAuthAdapter) {}

    onModuleInit() {
        if (!admin.apps.length && process.env.FIREBASE_ADMIN_SDK_SA) {
            admin.initializeApp({
                credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_ADMIN_SDK_SA)),
            });
        }
    }

    async createUser(email: string, password: string) {
        try {
            const userRecord = await admin.auth().createUser({
                email,
                password,
            });
            return userRecord;
        } catch (error) {
            throw new Error(`Error creating user: ${error.message}`);
        }
    }

    async setAdminRole(uid: string): Promise<void>{
        try {
            await admin.auth().setCustomUserClaims(uid, { admin: true });
        } catch (error) {
            throw new Error(`Error set admin role: ${error.message}`);
        }
    }

    async signInWithEmailAndPassword(email: string, password: string): Promise<string> {
        try {
            return this.firebaseAuthAdapter.signInWithEmailAndPassword(email, password);
        } catch (error) {
            throw new Error(`Error sign-in with email and password: ${error.message}`);
        }
    }
}
