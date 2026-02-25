import type { IMessageRepo } from '../../domain/ports';
import type { Message } from '../../domain/entities/Message';

export class GetMessagesUseCase {
    messageRepo: IMessageRepo;
  constructor(messageRepo: IMessageRepo) { this.messageRepo = messageRepo; }

    async execute(matchId: string): Promise<Message[]> {
        return this.messageRepo.getByMatch(matchId);
    }
}

export class SendMessageUseCase {
    messageRepo: IMessageRepo;
  constructor(messageRepo: IMessageRepo) { this.messageRepo = messageRepo; }

    async execute(matchId: string, senderId: string, content: string): Promise<Message> {
        return this.messageRepo.send(matchId, senderId, content);
    }
}
