import {
    IsNotEmpty,
    IsString,
    IsEmail,
} from 'class-validator'

export class LoginPayloadDTO {
    @IsString()
    @IsNotEmpty()
    email: string

    @IsString()
    @IsNotEmpty()
    password: string
}

export class CreateUserDTO {
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsNotEmpty()
    password: string;
}

export class SetAdminRoleDTO {
    @IsString()
    @IsNotEmpty()
    uid: string;
}
