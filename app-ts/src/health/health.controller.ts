import { HealthService } from './health.service';
import { Controller, Get } from '@nestjs/common';

@Controller()
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get('/healthz')
  healthz(): string {
    return this.healthService.checkHealth();
  }

  @Get('/readyz')
  readyz(): string {
    return this.healthService.checkReady();
  }
}
