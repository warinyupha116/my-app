import { BadRequestException, Injectable } from '@nestjs/common';

export type BookType = 'general' | 'reserve' | 'reference';

const FINE_RATES: Record<BookType, number> = {
  general: 5,
  reserve: 20,
  reference: 50,
};

const GRACE_DAYS = 3;
const MAX_FINE = 500;

export interface FineCalculationResult {
  days: number;
  type: BookType;
  chargeableDays: number;
  rate: number;
  total: number;
}

@Injectable()
export class FineService {
  calculateFine(daysParam?: string, typeParam?: string): FineCalculationResult {
    if (daysParam === undefined || !/^-?\d+$/.test(daysParam.trim())) {
      throw new BadRequestException(
        'days must be an integer greater than or equal to 0',
      );
    }

    const days = Number(daysParam.trim());
    if (days < 0) {
      throw new BadRequestException('days must be greater than or equal to 0');
    }

    if (!typeParam || !(typeParam in FINE_RATES)) {
      throw new BadRequestException(
        'type must be one of: general, reserve, reference',
      );
    }

    const type = typeParam as BookType;
    const chargeableDays = Math.max(0, days - GRACE_DAYS);
    const rate = FINE_RATES[type];
    const total = Math.min(MAX_FINE, chargeableDays * rate);

    return {
      days,
      type,
      chargeableDays,
      rate,
      total,
    };
  }
}
