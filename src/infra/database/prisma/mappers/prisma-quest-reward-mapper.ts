import { UniqueEntityID } from '@/core/entities/unique-entity-id';
import { QuestReward } from '@/domain/habbitTracker/enterprise/entities/quest-reward';
import type { Prisma, Reward as PrismaReward } from '@prisma/client';

export class PrismaQuestRewardMapper {
	static toDomain(raw: PrismaReward): QuestReward {
		if (!raw.questId) {
			throw new Error('Invalid comment type.');
		}

		return QuestReward.create(
			{
				type: raw.type,
				amount: raw.amount,
			},
			new UniqueEntityID(raw.id),
		);
	}

	static toPersistance(reward: QuestReward): Prisma.RewardUncheckedCreateInput {
		return {
			type: reward.type,
			amount: reward.amount,
		};
	}
}
