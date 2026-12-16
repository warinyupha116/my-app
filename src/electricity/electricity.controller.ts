import { Controller, Get, Query } from '@nestjs/common';
import type { ElectricityCalculationResult } from './electricity.service';
import {
  ElectricityService,
} from './electricity.service';

@Controller('electricity')
export class ElectricityController {
  constructor(private readonly electricityService: ElectricityService) {}

  @Get()
  getElectricity(
    @Query('units') units?: string,
    @Query('type') type?: string,
  ): ElectricityCalculationResult {
    return this.electricityService.calculateElectricity(units, type);
  }
}