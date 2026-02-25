import type { IMatchRepo } from '../../domain/ports';
import type { Match, MatchStatus } from '../../domain/entities/Match';

export class GetMatchesUseCase {
    matchRepo: IMatchRepo;
  constructor(matchRepo: IMatchRepo) { this.matchRepo = matchRepo; }

    async execute(userId: string): Promise<Match[]> {
        return this.matchRepo.getByUser(userId);
    }
}

export class CreateMatchUseCase {
    matchRepo: IMatchRepo;
  constructor(matchRepo: IMatchRepo) { this.matchRepo = matchRepo; }

    async execute(requesterId: string, receiverId: string): Promise<Match> {
        return this.matchRepo.create(requesterId, receiverId);
    }
}

export class UpdateMatchStatusUseCase {
    matchRepo: IMatchRepo;
  constructor(matchRepo: IMatchRepo) { this.matchRepo = matchRepo; }

    async execute(matchId: string, status: MatchStatus): Promise<Match> {
        return this.matchRepo.updateStatus(matchId, status);
    }
}
