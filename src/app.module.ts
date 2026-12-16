import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConverterModule } from './converter/converter.module';
import { ShippingModule } from './shipping/shipping.module';
import { FineModule } from './fine/fine.module';
import { ElectricityModule } from './electricity/electricity.module';

@Module({
  imports: [ConverterModule, ShippingModule, FineModule, ElectricityModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}