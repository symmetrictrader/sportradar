import type { IBlockRepo, IReportRepo } from '../../domain/ports';
import type { Block } from '../../domain/entities/Block';
import type { Report } from '../../domain/entities/Report';

export class BlockUserUseCase {
    blockRepo: IBlockRepo;
  constructor(blockRepo: IBlockRepo) { this.blockRepo = blockRepo; }

    async execute(blockerId: string, blockedId: string): Promise<Block> {
        return this.blockRepo.block(blockerId, blockedId);
    }
}

export class UnblockUserUseCase {
    blockRepo: IBlockRepo;
  constructor(blockRepo: IBlockRepo) { this.blockRepo = blockRepo; }

    async execute(blockerId: string, blockedId: string): Promise<void> {
        return this.blockRepo.unblock(blockerId, blockedId);
    }
}

export class ReportUserUseCase {
    reportRepo: IReportRepo;
  constructor(reportRepo: IReportRepo) { this.reportRepo = reportRepo; }

    async execute(data: Omit<Report, 'id' | 'createdAt'>): Promise<Report> {
        return this.reportRepo.create(data);
    }
}
