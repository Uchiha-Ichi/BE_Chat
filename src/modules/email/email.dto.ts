import { IsEmail, IsOptional, IsString } from 'class-validator';

export class EmailEntity {
  @IsEmail()
  @IsOptional()
  to?: string; 

  @IsEmail()
  @IsOptional()
  from?: string;

  @IsString()
  subject: string;

  @IsEmail()
  @IsOptional()
  cc?: string;

  @IsEmail()
  @IsOptional()
  bcc?: string;

  @IsString()
  template?: string;

  @IsString()
  html?: string;

  @IsString()
  text?: string;
}
