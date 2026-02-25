import type { IRatingRepo } from '../../domain/ports';
import type { Rating } from '../../domain/entities/Rating';

export class GetRatingsUseCase {
    ratingRepo: IRatingRepo;
  constructor(ratingRepo: IRatingRepo) { this.ratingRepo = ratingRepo; }

    async execute(matchId: string): Promise<Rating[]> {
        return this.ratingRepo.getByMatch(matchId);
    }
}

export class CreateRatingUseCase {
    ratingRepo: IRatingRepo;
  constructor(ratingRepo: IRatingRepo) { this.ratingRepo = ratingRepo; }

    async execute(data: Omit<Rating, 'id' | 'isVisible' | 'createdAt'>): Promise<Rating> {
        return this.ratingRepo.create(data);
    }
}
