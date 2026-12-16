import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Jorge Torres!';
  }

  getHealth(): any {
    return {
      service: 'resistance-api',
      autor: 'Jorge Torres',
      version: '0.0.1',
    };
  }

  postRegistroAlumnos(): any {
    return {
      nombre: 'Koyi',
      apellido: 'Jorge Torres',
      carrera: 'piloto',
    };
  }

  getUsuario(id: string): any {
    return {
      id: id,
      nombre: 'Koyi',
      apellido: 'Kabuto',
      carrera: 'piloto',
    };
  }

  getOrdenes(estado: string, pagado:string): any {
    return {
      estado: estado,
      pagado: pagado
    };
  }

  createPerfil(data: any): any {
    return {
      mensaje: 'Registro Incluido',
      nombre: data.nombre,
      apellido: data.apellido,
      edad: data.edad
    };
  }

  modificarPerfil(data: any, id: string): any {
    return {
      mensaje: 'Registro Modificado',
      id:id,
      nombre: data.nombre,
      apellido: data.apellido,
      edad: data.edad
    };
  }
  modificarEdadPerfil(data: any, id: string): any {
    return {
      mensaje: 'Registro Modificado',
      id:id,
      nombre: data.nombre,
      apellido: data.apellido,
      edad: data.edad
    };
  }

  borrarPerfil(id: string): any {
    return {
      mensaje: 'Registro borrado',
      id:id,
      nombre: "Samuel",
      apellido: "Jackson",
      edad: 70
    };
  }
  
}
