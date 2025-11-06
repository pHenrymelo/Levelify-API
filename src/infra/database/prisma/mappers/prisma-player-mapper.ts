import { UniqueEntityID } from '@/core/entities/unique-entity-id';
import { Player } from '@/domain/habbitTracker/enterprise/entities/player';
import type { Prisma } from '@prisma/client';
import type { PrismaUserWithPlayer } from '../utils/type-guards';

export class PrismaPlayerMapper {
	static toDomain(raw: PrismaUserWithPlayer): Player {
		return Player.create(
			{
				name: raw.name,
				email: raw.email,
				password: raw.password,
				level: raw.player.level,
				xp: raw.player.xp,
				gold: raw.player.gold,
				title: raw.player.title ?? null,
				job: raw.player.job ?? null,
				hpMax: raw.player.hpMax,
				hp: raw.player.hp,
				mpMax: raw.player.mpMax,
				mp: raw.player.mp,
				staminaMax: raw.player.staminaMax,
				stamina: raw.player.stamina,
				strength: raw.player.strength,
				agility: raw.player.agility,
				vitality: raw.player.vitality,
				intelligence: raw.player.intelligence,
				perception: raw.player.perception,
				attributePoints: raw.player.attributePoints,
				createdAt: raw.player.createdAt,
				updatedAt: raw.player.updatedAt,
			},
			new UniqueEntityID(raw.id),
		);
	}

	static toCreatePersistence(player: Player): Prisma.UserCreateInput {
		const playerData: Prisma.PlayerCreateWithoutUserInput = {
			level: player.level,
			xp: player.xp,
			gold: player.gold,
			title: player.title,
			job: player.job,
			hpMax: player.hpMax,
			hp: player.hp,
			mpMax: player.mpMax,
			mp: player.mp,
			staminaMax: player.staminaMax,
			stamina: player.stamina,
			strength: player.strength,
			agility: player.agility,
			vitality: player.vitality,
			intelligence: player.intelligence,
			perception: player.perception,
			attributePoints: player.attributePoints,
		};

		const userData: Prisma.UserCreateInput = {
			id: player.id.toString(),
			name: player.name,
			email: player.email,
			password: player.password,
			player: { create: playerData },
		};

		return userData;
	}

	static toUpdatePersistence(player: Player): Prisma.UserUpdateInput {
		const playerUpdateData: Prisma.PlayerUpdateWithoutUserInput = {
			level: player.level,
			xp: player.xp,
			gold: player.gold,
			title: player.title,
			job: player.job,
			hpMax: player.hpMax,
			hp: player.hp,
			mpMax: player.mpMax,
			mp: player.mp,
			staminaMax: player.staminaMax,
			stamina: player.stamina,
			strength: player.strength,
			agility: player.agility,
			vitality: player.vitality,
			intelligence: player.intelligence,
			perception: player.perception,
			attributePoints: player.attributePoints,
		};

		const userUpdateData: Prisma.UserUpdateInput = {
			name: player.name,
			email: player.email,
			password: player.password,
			player: { update: playerUpdateData },
		};

		return userUpdateData;
	}
}
