import { Module } from '@nestjs/common';
import { PackingModule } from './/packing/packing.module';
import { AuthModule } from './/auth/auth.module';

@Module({
  imports: [AuthModule, PackingModule],
})
export class AppModule {}
