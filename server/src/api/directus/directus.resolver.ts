import { Resolver } from '@nestjs/graphql';
import { DirectusService } from './directus.service';

@Resolver()
export class DirectusResolver {
  constructor(private readonly directusService: DirectusService) {}
}
