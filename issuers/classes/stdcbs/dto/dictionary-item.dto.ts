import { IsNotEmpty, IsString } from 'class-validator';

export class DictionaryItemDto {
  @IsString()
  @IsNotEmpty()
  code: string;

  @IsString()
  name: string;
}
