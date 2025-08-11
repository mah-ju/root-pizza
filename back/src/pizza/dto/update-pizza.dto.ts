import { CreatePizzaDto } from './create-pizza.dto';
import { PartialType } from '@nestjs/mapped-types';

export class UpdatePizzaDto extends PartialType(CreatePizzaDto) {}
