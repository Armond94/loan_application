import { Injectable, CanActivate, ExecutionContext, ForbiddenException, UnauthorizedException } from '@nestjs/common';
import * as admin from 'firebase-admin';

@Injectable()
export class FirebaseAdminGuard implements CanActivate {
    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const token = this.extractTokenFromHeader(request);

        if (!token) {
            throw new UnauthorizedException('No Firebase token provided');
        }

        try {
            const decodedToken = await admin.auth().verifyIdToken(token);
            request.user = decodedToken;

            const userRecord = await admin.auth().getUser(decodedToken.uid);

            if (!userRecord.customClaims?.admin) {
                throw new ForbiddenException('User is not an admin');
            }

            return true;
        } catch (error) {
            throw new UnauthorizedException('Invalid or expired Firebase token');
        }
    }

    private extractTokenFromHeader(request: any): string | null {
        const authHeader = request.headers['authorization'];
        if (authHeader && authHeader.startsWith('Bearer ')) {
            return authHeader.split(' ')[1];
        }
        return null;
    }
}
