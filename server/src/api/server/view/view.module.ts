import { Module } from '@nestjs/common'
import { PrismaService } from 'src/prisma/prisma.service'
import { ViewResolver } from './view.resolver'
import { ViewService } from './view.service'

@Module({
	providers: [ViewResolver, ViewService, PrismaService],
})
export class ViewModule {}
