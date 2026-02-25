import type { IAuthPort } from '../../domain/ports';
import type { AuthUser, AuthSession } from '../../domain/entities/Auth';

export class SignUpUseCase {
    auth: IAuthPort;
  constructor(auth: IAuthPort) { this.auth = auth; }

    async execute(email: string, password: string, displayName: string): Promise<{ user: AuthUser; session: AuthSession }> {
        return this.auth.signUp(email, password, displayName);
    }
}

export class SignInUseCase {
    auth: IAuthPort;
  constructor(auth: IAuthPort) { this.auth = auth; }

    async execute(email: string, password: string): Promise<{ user: AuthUser; session: AuthSession }> {
        return this.auth.signIn(email, password);
    }
}

export class SignOutUseCase {
    auth: IAuthPort;
  constructor(auth: IAuthPort) { this.auth = auth; }

    async execute(): Promise<void> {
        return this.auth.signOut();
    }
}

export class GetSessionUseCase {
    auth: IAuthPort;
  constructor(auth: IAuthPort) { this.auth = auth; }

    async execute(): Promise<{ user: AuthUser; session: AuthSession } | null> {
        return this.auth.getSession();
    }
}
