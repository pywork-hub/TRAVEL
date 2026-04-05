import { Module } from '@nestjs/common'
import { HostingService } from '../hosting/hosting.service'
import { PropertyResolver } from './property.resolver'
import { PropertyService } from './property.service'

@Module({
	providers: [PropertyResolver, PropertyService, HostingService],
})
export class PropertyModule {}
