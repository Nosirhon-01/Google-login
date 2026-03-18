import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  @Get('google')
  @UseGuards(AuthGuard('google'))
  authGoogle() {}

  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  loginGoogle(@Req() req) {
    return {
      success: true,
      data: req.user,
    };
  }
}

