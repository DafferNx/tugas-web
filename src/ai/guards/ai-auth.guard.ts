import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AiAuthGuard implements CanActivate {
  constructor(private readonly config: ConfigService) { }

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader: string | undefined = request.headers?.authorization;
    const expectedToken = this.config.get<string>('AI_ACCESS_TOKEN');
    if (!expectedToken) {
      throw new UnauthorizedException('Konfigurasi AI_ACCESS_TOKEN belum diatur.');
    }

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Token autentikasi tidak ditemukan.');
    }

    const token = authHeader.slice(7).trim();
    if (token !== expectedToken) {
      throw new UnauthorizedException('Token autentikasi tidak valid.');
    }

    return true;
  }
}
