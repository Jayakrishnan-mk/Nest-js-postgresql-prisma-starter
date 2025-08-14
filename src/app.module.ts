import { Module } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { ExampleModule } from './modules/example/example.module';

@Module({
  imports: [ExampleModule],
  providers: [PrismaService],
})
export class AppModule {}