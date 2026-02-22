import { IsDate, IsObject, ValidateNested } from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { DictionaryItemDto } from './dictionary-item.dto';
import { format, parseISO } from 'date-fns';

export class RouteDto {
//   @IsDate()
// //  @Transform(({ value }) => format(value, "yyyy-MM-dd'T'HH:mm:ss'+00:00'"), { toPlainOnly: true })
//   @Type(() => Date)
  date: Date;

  @IsObject()
  @ValidateNested()
  @Type(() => DictionaryItemDto)
  locationBegin: DictionaryItemDto;

  @IsObject()
  @ValidateNested()
  @Type(() => DictionaryItemDto)
  locationEnd: DictionaryItemDto;
}
