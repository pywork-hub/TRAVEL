import { Field, InputType } from '@nestjs/graphql'
import { IsString } from 'class-validator'

@InputType()
export class EditBedInput {
  @Field(() => String)
  @IsString()
  count: string

  @Field(() => String)
  @IsString()
  bed: string
}
