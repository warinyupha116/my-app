import { Controller, Get, Query } from '@nestjs/common';
import type { FineCalculationResult } from './fine.service';
import { FineService } from './fine.service';

@Controller('fine')
export class FineController {
  constructor(private readonly fineService: FineService) {}

  @Get()
  getFine(
    @Query('days') days?: string,
    @Query('type') type?: string,
  ): FineCalculationResult {
    return this.fineService.calculateFine(days, type);
  }
}