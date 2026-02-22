import { IsInt } from 'class-validator';

export class FareTotalDto {
  @IsInt()
  tarif: number;

  @IsInt()
  taxes: number;

  @IsInt()
  fee_sa: number;

  @IsInt()
  comis_sa: number;

  @IsInt()
  total: number;
}
