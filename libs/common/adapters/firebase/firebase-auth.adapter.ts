import {BadRequestException, Injectable} from '@nestjs/common'
import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, Auth } from 'firebase/auth';
import { ConfigService } from '@nestjs/config';


@Injectable()
export class FirebaseAuthAdapter {
  private firebaseApp: FirebaseApp;
  private firebaseAuth: Auth;

  constructor(private configService: ConfigService) {}

  onModuleInit() {
    const firebaseConfig = this.configService.get<string>('FIREBASE_API_CONFIG');

    this.initializeFirebase(firebaseConfig);
  }

  private initializeFirebase(firebaseConfig?: string ): void {
    if (!getApps().length) {
      try {
        if (!process.env.FIREBASE_API_CONFIG) {
          throw new Error('FIREBASE_API_CONFIG environment variable is not set');
        }

        const webConfig = JSON.parse(process.env.FIREBASE_API_CONFIG);

        this.firebaseApp = initializeApp(webConfig);
        this.firebaseAuth = getAuth(this.firebaseApp);

      } catch (error) {
        throw new Error('Failed to initialize Firebase');
      }
    } else {
      this.firebaseApp = getApps()[0];
      this.firebaseAuth = getAuth(this.firebaseApp);
    }
  }

  async signInWithEmailAndPassword(email: string, password: string): Promise<string> {
    try {
      if (!this.firebaseAuth) {
        throw new Error('Firebase Auth not initialized');
      }

      const userCredential = await signInWithEmailAndPassword(
          this.firebaseAuth,
          email,
          password
      );

      const idToken = await userCredential.user.getIdToken();
      return idToken;
    } catch (error) {
      throw new BadRequestException(error.message)

    }
  }
}