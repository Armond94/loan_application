import {Body, Controller, Post, UseGuards} from '@nestjs/common';
import { AuthService } from './services/auth.service';
import {CreateUserDTO, LoginPayloadDTO} from "./dto/auth.dto";
import {FirebaseAuthGuard} from "libs/common/guards/firebase-auth.guard";
import {FirebaseAdminGuard} from "libs/common/guards/firebase-admin.guard";

@Controller('/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/login')
  async login(@Body() body: LoginPayloadDTO) {
    const token = await this.authService.login(body);
    return { token };
  }
  // This is for testing purpose, its for add admin role
  // @Patch('/users/roles')
  // async setAdminRole(@Body() body: SetAdminRoleDTO) {
  //   const token = await this.authService.setAdminRole(body.uid);
  //   return { token };
  // }

  @Post('/user')
  @UseGuards(FirebaseAuthGuard, FirebaseAdminGuard)
  async createUser(@Body() body: CreateUserDTO) {
    return this.authService.createUser(body);
  }
}
