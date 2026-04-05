import { Module } from '@nestjs/common';
import { DirectusService } from './directus.service';
import { DirectusResolver } from './directus.resolver';

@Module({
  providers: [DirectusResolver, DirectusService],
})
export class DirectusModule {}
