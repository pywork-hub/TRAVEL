import { Module } from '@nestjs/common';
import { HostingService } from './hosting.service';
import { HostingResolver } from './hosting.resolver';

@Module({
  providers: [HostingResolver, HostingService],
})
export class HostingModule {}
