import { Role } from "./role.enum";

export class SignupDto {
  username: string;
  password: string;
  role: Role;
}