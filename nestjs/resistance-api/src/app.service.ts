import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Jorge Torres!';
  }

  getHealth(): any {
    return {
      service:'resistance-api',
      autor:'Jorge Torres',
      version:'0.0.1'
    };
  }
}
