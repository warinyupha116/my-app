import { BadRequestException, Injectable } from '@nestjs/common';

type Zone = 'bangkok' | 'north' | 'south';

const ZONE_FEE: Record<Zone, number> = {
  bangkok: 0,
  north: 10,
  south: 25,
};

@Injectable()
export class ShippingService {
  calculate(weightRaw?: string, zoneRaw?: string) {
    const weight = Number(weightRaw);
    if (!weightRaw || weightRaw.trim() === '' || Number.isNaN(weight) || weight <= 0) {
      throw new BadRequestException('weight must be a number greater than 0');
    }

    const zone = (zoneRaw ?? '').toLowerCase() as Zone;
    if (!(zone in ZONE_FEE)) {
      throw new BadRequestException('zone must be one of: bangkok, north, south');
    }

    const extraKg = weight > 1 ? Math.ceil(weight - 1) : 0;
    const baseFee = 50 + extraKg * 18;
    const zoneFee = ZONE_FEE[zone];
    const total = baseFee + zoneFee;

    return {
      weight,
      zone,
      baseFee,
      zoneFee,
      total,
    };
  }
}