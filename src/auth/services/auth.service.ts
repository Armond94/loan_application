import {BadRequestException, Injectable} from '@nestjs/common';
import {CreateUserDTO, LoginPayloadDTO} from "../dto/auth.dto";
import {FirebaseAuthAdapter} from "../../../libs/common/adapters/firebase/firebase-auth.adapter";
import {FirebaseAdminService} from "../../../libs/common/services/firebase.service";
import {auth} from "firebase-admin";
import UserRecord = auth.UserRecord;

@Injectable()
export class AuthService {
  constructor(private readonly firebaseAdminService: FirebaseAdminService) {}

  async login(payload: LoginPayloadDTO): Promise<string> {
    try {
      const { email, password } = payload

      return this.firebaseAdminService.signInWithEmailAndPassword(email, password);
    } catch (error){
      throw new BadRequestException(error.message)
    }
  }

  async setAdminRole(uid: string):Promise<void> {
    try {
      await this.firebaseAdminService.setAdminRole(uid);
    } catch (error) {
      throw new BadRequestException(error.message)
    }
  }

  async createUser(payload: CreateUserDTO): Promise<UserRecord> {
    return this.firebaseAdminService.createUser(payload.email, payload.password);
  }
}
