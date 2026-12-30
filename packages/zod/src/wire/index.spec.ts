import { describe, expect, test } from 'bun:test';
import type { z } from 'zod';
import {
	bigIntSchema,
	dateTimeSchema,
	longSchema,
	timestampSchema,
} from '../scalars';
import {
	bigIntWireSchema,
	dateTimeWireSchema,
	longWireSchema,
	timestampWireSchema,
} from './index';

const messages = (schema: z.ZodType, value: unknown) =>
	schema.safeParse(value).error?.issues.map(({ message }) => message);

describe.each([
	[
		'DateTime',
		dateTimeWireSchema,
		dateTimeSchema,
		['2024-03-10T12:00:00.123456+01:00', '0000-01-01T00:00:00Z'],
		['0000-01-01T00:00:00+01:00', '2024-03-10T12:00:00-00:00', 'nope', 1],
	],
	[
		'Timestamp',
		timestampWireSchema,
		timestampSchema,
		[0, -1],
		[-0, 1.5, 8.64e15 + 1, '0'],
	],
	[
		'BigInt',
		bigIntWireSchema,
		bigIntSchema,
		['9223372036854775808', 12],
		['012', -0, 2 ** 53, true],
	],
	[
		'Long',
		longWireSchema,
		longSchema,
		['9223372036854775807', -12],
		['9223372036854775808', '-0', 2 ** 53],
	],
])('%s on the wire', (_name, wire, codec, accepted, refused) => {
	test.each(accepted)('keeps %p as it came', (value) => {
		expect(wire.parse(value) as unknown).toBe(value);
	});

	test.each(refused)('refuses %p as the codec does', (value) => {
		const issues = messages(codec, value);
		expect(issues).toBeDefined();
		expect(messages(wire, value)).toEqual(issues);
	});
});
