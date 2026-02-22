import { Type } from 'class-transformer';
import { IsDate, IsNotEmptyObject, IsObject, IsString, ValidateNested } from 'class-validator';
import { ProductsDto } from './products.dto';

export class ReservationDto {
  @IsString()
  token: string;

  @IsString()
  recordLocator: string;

  @IsString()
  regLocator: string;

  @IsDate()
  @Type(() => Date)
  date: Date;

  @IsDate()
  @Type(() => Date)
  timeLimit: Date;

  @ValidateNested()
  @Type(() => ProductsDto)
  products: ProductsDto;
}