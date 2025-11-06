import type { Player } from '@/domain/habbitTracker/enterprise/entities/player';

export abstract class PlayersRepository {
	abstract findById(id: string): Promise<Player | null>;
	abstract findByEmail(email: string): Promise<Player | null>;
	abstract create(player: Player): Promise<void>;
	abstract save(player: Player): Promise<void>;
}
