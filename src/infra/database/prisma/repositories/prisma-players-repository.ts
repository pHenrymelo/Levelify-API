import type { PlayersRepository } from '@/domain/habbitTracker/application/repositories/players-repository';
import type { Player } from '@/domain/habbitTracker/enterprise/entities/player';
import { Injectable } from '@nestjs/common';
import { PrismaPlayerMapper } from '../mappers/prisma-player-mapper';
import { PrismaService } from '../prisma.service';
import { hasPlayer } from '../utils/type-guards';

@Injectable()
export class PrismaPlayersRepository implements PlayersRepository {
	constructor(private readonly prisma: PrismaService) {}

	async create(player: Player): Promise<void> {
		const data = PrismaPlayerMapper.toCreatePersistence(player);
		await this.prisma.user.create({ data });
	}

	async save(player: Player): Promise<void> {
		const data = PrismaPlayerMapper.toUpdatePersistence(player);
		await this.prisma.user.update({
			where: { id: player.id.toString() },
			data,
		});
	}

	async findByEmail(email: string): Promise<Player | null> {
		const user = await this.prisma.user.findUnique({
			where: { email },
			include: { player: true },
		});
		if (!user || !hasPlayer(user)) return null;
		return PrismaPlayerMapper.toDomain(user);
	}

	async findById(id: string): Promise<Player | null> {
		const user = await this.prisma.user.findUnique({
			where: { id },
			include: { player: true },
		});
		if (!user || !hasPlayer(user)) return null;
		return PrismaPlayerMapper.toDomain(user);
	}
}
