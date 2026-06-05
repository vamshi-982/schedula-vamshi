import { Injectable } from '@nestjs/common';
import { SignupDto } from './signup.dto';
import { LoginDto } from './login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private jwtService: JwtService){}
  private users: SignupDto[]=[];

  signup(signupDto: SignupDto) {
    this.users.push(signupDto);

    return {
      message: 'User registered successfully',
      user: signupDto,
    };
  }

  login(loginDto: LoginDto) {
    const user = this.users.find(
      (u) =>
        u.username === loginDto.username &&
        u.password === loginDto.password,
    );

    if (!user) {
      return {
        message: 'Invalid credentials',
      };
    }
    const payload = {
  username: user.username,
  role: user.role,
};

const token = this.jwtService.sign(payload);

return {
  message: 'Login successful',
  access_token: token,
};
 }
}