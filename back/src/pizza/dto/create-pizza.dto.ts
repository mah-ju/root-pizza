import { IsString, IsNumber, IsNotEmpty } from 'class-validator';

export class CreatePizzaDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  description: string;

  @IsNumber()
  @IsNotEmpty()
  price: number;

  @IsNotEmpty()
  @IsString()
  image: string;
}
