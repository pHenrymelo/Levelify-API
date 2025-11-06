import { UniqueEntityID } from '@/core/entities/unique-entity-id';
import { Goal } from '@/domain/habbitTracker/enterprise/entities/goal';
import type { Prisma, Goal as PrismaGoal } from '@prisma/client';

export class PrismaGoalMapper {
	static toDomain(raw: PrismaGoal): Goal {
		return Goal.create(
			{
				statement: raw.statement,
				questId: new UniqueEntityID(raw.questId),
				completed: raw.completed,
			},
			new UniqueEntityID(raw.id),
		);
	}

	static toPersistance(goal: Goal): Prisma.GoalUncheckedCreateInput {
		return {
			id: goal.id.toString(),
			questId: goal.questId.toString(),
			statement: goal.statement,
			completed: goal.completed,
		};
	}
}
