import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './signup.dto';
import { LoginDto } from './login.dto';
import { Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from './roles.decorator';
import { RolesGuard } from './roles.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  signup(@Body() signupDto: SignupDto) {
    return this.authService.signup(signupDto);
  }

  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

@Get('doctor/profile')
@UseGuards(AuthGuard('jwt'),RolesGuard)
@Roles('DOCTOR')
doctorProfile() {
  return {
    message: 'Doctor Profile Accessed',
  };
}

@Get('patient/profile')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('PATIENT')
patientProfile() {
  return {
    message: 'Patient Profile Accessed',
  };
}
}