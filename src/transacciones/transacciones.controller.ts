import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Rol, TipoTransaccion } from '../generated/prisma/client';
import { UsuarioActual } from '../auth/usuario-actual.decorator';
import { TransaccionesService } from './transacciones.service';
import { CreateTransaccionDto } from './dto/create-transaccione.dto';
import { UpdateTransaccionDto } from './dto/update-transaccione.dto';
import { FiltrarTransaccionesDto } from './dto/filtrar-transacciones.dto';
import { ErrorRespuestaDto } from '../common/dto/error-respuesta.dto';

@ApiTags('transacciones')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@ApiResponse({ status: 401, description: 'No autenticado', type: ErrorRespuestaDto })
@Controller('transacciones')
export class TransaccionesController {
  constructor(private readonly transaccionesService: TransaccionesService) {}

  @Post()
  crear(
    @Body() dto: CreateTransaccionDto,
    @UsuarioActual() usuario: { id: number },
  ) {
    return this.transaccionesService.crear(dto, usuario.id);
  }

  @Get()
  @ApiQuery({ name: 'tipo', required: false, enum: TipoTransaccion })
  @ApiQuery({ name: 'desde', required: false, example: '2026-01-01' })
  @ApiQuery({ name: 'hasta', required: false, example: '2026-01-31' })
  @ApiQuery({ name: 'pagina', required: false, example: 1 })
  @ApiQuery({ name: 'limite', required: false, example: 10 })
  @ApiResponse({ status: 400, description: 'Filtros inválidos', type: ErrorRespuestaDto })
  obtenerMias(
    @Query() filtros: FiltrarTransaccionesDto,
    @UsuarioActual() usuario: { id: number },
  ) {
    return this.transaccionesService.obtenerMias(usuario.id, filtros);
  }

  @Get('admin/todas')
  @UseGuards(RolesGuard)
  @Roles([Rol.ADMIN])
  @ApiQuery({ name: 'tipo', required: false, enum: TipoTransaccion })
  @ApiQuery({ name: 'desde', required: false, example: '2026-01-01' })
  @ApiQuery({ name: 'hasta', required: false, example: '2026-01-31' })
  @ApiQuery({ name: 'pagina', required: false, example: 1 })
  @ApiQuery({ name: 'limite', required: false, example: 10 })
  @ApiResponse({ status: 400, description: 'Filtros inválidos', type: ErrorRespuestaDto })
  @ApiResponse({ status: 403, description: 'Sin permisos de admin', type: ErrorRespuestaDto })
  obtenerTodasAdmin(@Query() filtros: FiltrarTransaccionesDto) {
    return this.transaccionesService.obtenerTodasAdminConFiltros(filtros);
  }

  @Get(':id')
  obtenerUna(
    @Param('id', ParseIntPipe) id: number,
    @UsuarioActual() usuario: { id: number },
  ) {
    return this.transaccionesService.obtenerUna(id, usuario.id);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTransaccionDto,
    @UsuarioActual() usuario: { id: number },
  ) {
    return this.transaccionesService.actualizar(id, dto, usuario.id);
  }

  @Delete(':id')
  eliminar(
    @Param('id', ParseIntPipe) id: number,
    @UsuarioActual() usuario: { id: number },
  ) {
    return this.transaccionesService.eliminar(id, usuario.id);
  }
}