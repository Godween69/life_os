import { IsEmail, IsString, IsBoolean } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Введите корректный email' })
  email: string;

  @IsString({ message: 'Введите пароль' })
  password: string;

  @IsBoolean()
  remember: boolean;
}
