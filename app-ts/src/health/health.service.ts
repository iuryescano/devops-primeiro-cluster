import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  checkHealth(): string {
    console.log('Health check invoked');
    return 'OK! Healthz is working fine.';
  }

  checkReady(): string {
    console.log('Readiness check invoked');
    return 'OK! Readyz is working fine.';
  }
}
