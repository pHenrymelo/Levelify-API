import type {
	Player as PrismaPlayer,
	User as PrismaUser,
} from '@prisma/client';

export type PrismaUserMaybePlayer = PrismaUser & {
	player: PrismaPlayer | null;
};
export type PrismaUserWithPlayer = PrismaUser & { player: PrismaPlayer };

export function hasPlayer(u: PrismaUserMaybePlayer): u is PrismaUserWithPlayer {
	return u.player !== null;
}
