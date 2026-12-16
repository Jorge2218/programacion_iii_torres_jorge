import { Body, Controller, Get, Param, Post, Query, Put, Patch, Delete } from '@nestjs/common';
import { AppService } from './app.service';

interface CrearPerfilDto {
  nombre: string;
  apellido: string;
  edad: number;
}

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  getHealth(): any {
    return this.appService.getHealth();
  }

  @Post('registro/alumnos')
  postRegistroAlumnos(): any {
    return this.appService.postRegistroAlumnos();
  }

  @Get('usuario/:id')
  getUsuario(@Param('id') id: string): any {
    return this.appService.getUsuario(id);
  }

  @Get('ordenes')
  getOrdenes(@Query('estado') estado: string,
    @Query('pagado') pagado: string): any {
    return this.appService.getOrdenes(estado, pagado);
  }

  @Post('crear/perfil')
  createPerfil(@Body() body:
    { nombre: string; apellido: string; edad: number }): any {
    return this.appService.createPerfil(body);
  }

  @Put('modificar/perfil/:id')
  modificarPerfil(
    @Param('id') id: string,
      @Body()body:
        {nombre: string; apellido: string; edad: number }): any {
    return this.appService.modificarPerfil(body, id);
  }

  @Patch('modificar-edad/perfil/:id')
  modificarEdadPerfil(
    @Param('id') id: string,
      @Body()body:
        {edad: number }): any {
    return this.appService.modificarEdadPerfil(body, id);
  }

  @Delete('borrar/perfil/:id')
  borrarPerfil(
    @Param('id') id: string,): any {
    return this.appService.borrarPerfil(id);
  }
}
