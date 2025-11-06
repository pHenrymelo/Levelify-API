import { Entity } from '@/core/entities/entity';
import type { UniqueEntityID } from '@/core/entities/unique-entity-id';
import type { Optional } from '@/core/types/optional';

export type PlayerProps = {
	name: string;
	email: string;
	password: string;
	level: number;
	xp: number;
	gold: number;
	title: string | null;
	job: string | null;
	hpMax: number;
	hp: number;
	mpMax: number;
	mp: number;
	staminaMax: number;
	stamina: number;
	strength: number;
	agility: number;
	vitality: number;
	intelligence: number;
	perception: number;
	attributePoints: number;
	createdAt: Date;
	updatedAt?: Date | null;
};

export class Player extends Entity<PlayerProps> {
	static create(
		props: Optional<
			PlayerProps,
			| 'level'
			| 'xp'
			| 'gold'
			| 'title'
			| 'job'
			| 'hpMax'
			| 'hp'
			| 'mpMax'
			| 'mp'
			| 'staminaMax'
			| 'stamina'
			| 'strength'
			| 'agility'
			| 'vitality'
			| 'intelligence'
			| 'perception'
			| 'attributePoints'
			| 'createdAt'
			| 'updatedAt'
		>,
		id?: UniqueEntityID,
	) {
		const hpMax = props.hpMax ?? 100;
		const mpMax = props.mpMax ?? 50;
		const staminaMax = props.staminaMax ?? 100;
		const player = new Player(
			{
				name: props.name,
				email: props.email,
				password: props.password,
				level: props.level ?? 1,
				xp: props.xp ?? 0,
				gold: props.gold ?? 0,
				title: props.title ?? null,
				job: props.job ?? null,
				hpMax,
				hp: Math.min(props.hp ?? hpMax, hpMax),
				mpMax,
				mp: Math.min(props.mp ?? mpMax, mpMax),
				staminaMax,
				stamina: Math.min(props.stamina ?? staminaMax, staminaMax),
				strength: props.strength ?? 0,
				agility: props.agility ?? 0,
				vitality: props.vitality ?? 0,
				intelligence: props.intelligence ?? 0,
				perception: props.perception ?? 0,
				attributePoints: props.attributePoints ?? 0,
				createdAt: props.createdAt ?? new Date(),
				updatedAt: props.updatedAt ?? null,
			},
			id,
		);
		return player;
	}

	get name() {
		return this.props.name;
	}
	get email() {
		return this.props.email;
	}
	get password() {
		return this.props.password;
	}
	get level() {
		return this.props.level;
	}
	get xp() {
		return this.props.xp;
	}
	get gold() {
		return this.props.gold;
	}
	get title() {
		return this.props.title;
	}
	get job() {
		return this.props.job;
	}
	get hpMax() {
		return this.props.hpMax;
	}
	get hp() {
		return this.props.hp;
	}
	get mpMax() {
		return this.props.mpMax;
	}
	get mp() {
		return this.props.mp;
	}
	get staminaMax() {
		return this.props.staminaMax;
	}
	get stamina() {
		return this.props.stamina;
	}
	get strength() {
		return this.props.strength;
	}
	get agility() {
		return this.props.agility;
	}
	get vitality() {
		return this.props.vitality;
	}
	get intelligence() {
		return this.props.intelligence;
	}
	get perception() {
		return this.props.perception;
	}
	get attributePoints() {
		return this.props.attributePoints;
	}

	set title(v: string | null) {
		this.props.title = v;
		this.touch();
	}
	set job(v: string | null) {
		this.props.job = v;
		this.touch();
	}

	allocateAttributes(
		delta: Partial<
			Record<
				'strength' | 'agility' | 'vitality' | 'intelligence' | 'perception',
				number
			>
		>,
	): boolean {
		const spend = Object.values(delta)
			.filter(Boolean)
			.reduce((a, b) => a + Math.max(0, Math.floor(b as number)), 0);
		if (spend > this.props.attributePoints) return false;
		this.props.strength += Math.max(0, Math.floor(delta.strength ?? 0));
		this.props.agility += Math.max(0, Math.floor(delta.agility ?? 0));
		this.props.vitality += Math.max(0, Math.floor(delta.vitality ?? 0));
		this.props.intelligence += Math.max(0, Math.floor(delta.intelligence ?? 0));
		this.props.perception += Math.max(0, Math.floor(delta.perception ?? 0));
		this.props.attributePoints -= spend;
		this.touch();
		return true;
	}

	gainXp(amount: number) {
		const n = Math.max(0, Math.floor(amount));
		this.props.xp += n;
		while (this.props.xp >= this.xpToNextLevel()) {
			this.props.xp -= this.xpToNextLevel();
			this.levelUp();
		}
		this.touch();
	}

	levelUp() {
		this.props.level += 1;
		this.props.attributePoints += 5;
		this.touch();
	}

	xpToNextLevel(): number {
		const lvl = Math.max(1, this.props.level);
		return Math.round(100 * lvl ** 1.3);
	}

	takeDamage(n: number) {
		const dmg = Math.max(0, Math.floor(n));
		this.props.hp = Math.max(
			0,
			Math.min(this.props.hp - dmg, this.props.hpMax),
		);
		this.touch();
	}

	useMana(n: number) {
		const cost = Math.max(0, Math.floor(n));
		this.props.mp = Math.max(
			0,
			Math.min(this.props.mp - cost, this.props.mpMax),
		);
		this.touch();
	}

	useStamina(n: number) {
		const cost = Math.max(0, Math.floor(n));
		this.props.stamina = Math.max(
			0,
			Math.min(this.props.stamina - cost, this.props.staminaMax),
		);
		this.touch();
	}

	restore(v: { hp?: number; mp?: number; stamina?: number }) {
		if (v.hp !== undefined)
			this.props.hp = Math.max(0, Math.min(Math.floor(v.hp), this.props.hpMax));
		if (v.mp !== undefined)
			this.props.mp = Math.max(0, Math.min(Math.floor(v.mp), this.props.mpMax));
		if (v.stamina !== undefined)
			this.props.stamina = Math.max(
				0,
				Math.min(Math.floor(v.stamina), this.props.staminaMax),
			);
		this.touch();
	}

	private touch() {
		this.props.updatedAt = new Date();
	}
}
