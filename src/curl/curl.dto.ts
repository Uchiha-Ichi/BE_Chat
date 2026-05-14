import { PartialType } from '@nestjs/swagger';
import {
  IsArray,
  IsNotEmpty,
  IsString,
  IsOptional,
  IsBoolean,
} from 'class-validator';
 
export class GetCurlPayloadDto {
  @IsString()
  @IsNotEmpty()
  url: string;

  @IsString()
  @IsOptional()
  token?: string;

  @IsOptional()
  addheaders?: any;

  @IsOptional()
  serviceToken?: string;

  @IsOptional()
  query?: any;

  @IsOptional()
  params?: any;

  @IsBoolean()
  bearer?: boolean;

  @IsOptional()
  another_config?: any;
}

export class PostCurlPayloadDto {
  @IsString()
  @IsNotEmpty()
  url: string;

  @IsString()
  @IsOptional()
  token?: string;

  @IsNotEmpty()
  @IsOptional()
  data?: any;

  @IsOptional()
  serviceToken?: string;

  @IsOptional()
  addheaders?: any;

  @IsBoolean()
  bearer?: boolean;
}

export class PutCurlPayloadDto {
  @IsString()
  @IsNotEmpty()
  url: string;

  @IsString()
  @IsOptional()
  token?: string;

  @IsOptional()
  @IsNotEmpty()
  data?: any;

  @IsOptional()
  addheaders?: any;

  @IsBoolean()
  bearer?: boolean;
}

export class DeleteCurlPayloadDto {
  @IsString()
  @IsNotEmpty()
  url: string;

  @IsString()
  @IsOptional()
  token?: string;

  @IsOptional()
  @IsNotEmpty()
  data?: any;

  @IsBoolean()
  bearer?: boolean;
}
