import { PartialType } from '@nestjs/mapped-types';
import { CreateTransaccionDto } from './create-transaccione.dto';

export class UpdateTransaccionDto extends PartialType(CreateTransaccionDto) {}
