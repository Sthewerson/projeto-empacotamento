import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class JwtGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  canActivate(ctx: ExecutionContext): boolean {
    const req: Request = ctx.switchToHttp().getRequest<Request>();
    const header: string | undefined = req.headers?.authorization;
    if (!header) return true;
    const [, token] = String(header).split(' ');
    try {
      this.jwt.verify(token);
      return true;
    } catch {
      return false;
    }
  }
}
