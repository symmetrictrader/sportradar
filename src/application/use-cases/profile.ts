import type { IUserRepo, IStoragePort, ISportRepo } from '../../domain/ports';
import type { User, UserSport } from '../../domain/entities/User';
import type { Sport } from '../../domain/entities/Sport';

export class GetProfileUseCase {
    userRepo: IUserRepo;
  constructor(userRepo: IUserRepo) { this.userRepo = userRepo; }

    async execute(userId: string): Promise<User | null> {
        return this.userRepo.getById(userId);
    }
}

export class UpdateProfileUseCase {
    userRepo: IUserRepo;
  constructor(userRepo: IUserRepo) { this.userRepo = userRepo; }

    async execute(userId: string, data: Partial<Pick<User, 'displayName' | 'bio' | 'mode' | 'goal' | 'availability' | 'baseCity' | 'isVisible' | 'ghostMode' | 'proStats'>>): Promise<User> {
        return this.userRepo.update(userId, data);
    }
}

export class UpdateSportsUseCase {
    userRepo: IUserRepo;
  constructor(userRepo: IUserRepo) { this.userRepo = userRepo; }

    async execute(userId: string, sports: Omit<UserSport, 'name' | 'icon'>[]): Promise<void> {
        return this.userRepo.updateSports(userId, sports);
    }
}

export class UploadAvatarUseCase {
    storage: IStoragePort;
  userRepo: IUserRepo;
  constructor(storage: IStoragePort, userRepo: IUserRepo) { this.storage = storage; this.userRepo = userRepo; }

    async execute(userId: string, file: File): Promise<string> {
        const url = await this.storage.uploadAvatar(userId, file);
        await this.userRepo.update(userId, { avatarUrl: url });
        return url;
    }
}

export class GetSportsUseCase {
    sportRepo: ISportRepo;
  constructor(sportRepo: ISportRepo) { this.sportRepo = sportRepo; }

    async execute(): Promise<Sport[]> {
        return this.sportRepo.getAll();
    }
}
