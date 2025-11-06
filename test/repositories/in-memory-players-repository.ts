import type { PlayersRepository } from '@/domain/habbitTracker/application/repositories/players-repository';
import type { Player } from '@/domain/habbitTracker/enterprise/entities/player';

export class InMemoryPlayersRepository implements PlayersRepository {
	public items: Player[] = [];

	async create(player: Player) {
		this.items.push(player);
	}

	async save(player: Player): Promise<void> {
		const idx = this.items.findIndex(
			(p) => p.id.toString() === player.id.toString(),
		);
		if (idx === -1) throw new Error('Player not found');
		this.items[idx] = player;
	}

	async findByEmail(email: string) {
		const player = this.items.find((item) => item.email === email);

		if (!player) {
			return null;
		}

		return player;
	}

	async findById(id: string): Promise<Player | null> {
		const player = this.items.find((item) => item.id.toString() === id);
		return player ?? null;
	}

	clear(): void {
		this.items = [];
	}
}
