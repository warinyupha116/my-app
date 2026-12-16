import { BadRequestException, Injectable } from '@nestjs/common';

export type CustomerType = 'residential' | 'business';

const SERVICE_CHARGES: Record<CustomerType, number> = {
  residential: 40,
  business: 90,
};

const TIER_1_LIMIT = 150;
const TIER_1_RATE = 3;
const TIER_2_RATE = 4;

export interface ElectricityCalculationResult {
  units: number;
  type: CustomerType;
  energyCharge: number;
  serviceCharge: number;
  total: number;
}

@Injectable()
export class ElectricityService {
  calculateElectricity(
    unitsParam?: string,
    typeParam?: string,
  ): ElectricityCalculationResult {
    if (unitsParam === undefined || !/^-?\d+$/.test(unitsParam.trim())) {
      throw new BadRequestException(
        'units must be an integer greater than or equal to 0',
      );
    }

    const units = Number(unitsParam.trim());
    if (units < 0) {
      throw new BadRequestException(
        'units must be greater than or equal to 0',
      );
    }

    if (!typeParam || !(typeParam in SERVICE_CHARGES)) {
      throw new BadRequestException(
        'type must be one of: residential, business',
      );
    }

    const type = typeParam as CustomerType;
    const tier1Units = Math.min(units, TIER_1_LIMIT);
    const tier2Units = Math.max(0, units - TIER_1_LIMIT);
    const energyCharge = tier1Units * TIER_1_RATE + tier2Units * TIER_2_RATE; //คำนวน
    const serviceCharge = SERVICE_CHARGES[type];
    const total = energyCharge + serviceCharge;

    return {
      units,
      type,
      energyCharge,
      serviceCharge,
      total,
    };
  }
}