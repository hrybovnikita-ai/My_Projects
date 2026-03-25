import { Module } from '@nestjs/common';
import { AppController } from './app'; 

@Module({
  controllers: [AppController],
})
export class AppModule {}