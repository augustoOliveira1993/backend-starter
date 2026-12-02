import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { Public } from '../common/auth.guard';
import { PrismaService } from '../common/prisma.service';
@Controller('health')
@Public()
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}
  @Get('live') live() { return {status:'ok'}; }
  @Get('ready') async ready() { let timer: ReturnType<typeof setTimeout> | undefined; try { await Promise.race([this.prisma.$queryRaw`SELECT 1`,new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('timeout')),2000);})]); return {status:'ok'}; } catch { throw new ServiceUnavailableException(); } finally { if(timer) clearTimeout(timer); } }
}
