import {
  Controller,
  Body,
  Post,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Delete,
} from '@nestjs/common';
import { CreatePizzaDto } from './dto/create-pizza.dto';
import { PizzaService } from './pizza.service';
import { UpdatePizzaDto } from './dto/update-pizza.dto';

@Controller('pizza')
export class PizzaController {
  constructor(private readonly pizzaService: PizzaService) {}

  @Post()
  create(@Body() dto: CreatePizzaDto) {
    return this.pizzaService.create(dto);
  }

  @Get()
  findAll() {
    return this.pizzaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.pizzaService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePizzaDto: UpdatePizzaDto,
  ) {
    return this.pizzaService.update(id, updatePizzaDto);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.pizzaService.delete(id);
  }
}
