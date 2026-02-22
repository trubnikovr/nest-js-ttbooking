import { IsNotEmpty, IsString } from 'class-validator';

export class CustomerDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  email: string;

  @IsString()
  countryCode?: string;

  @IsString()
  areaCode?: string;

  @IsString()
  phoneNumber?: string;
}
