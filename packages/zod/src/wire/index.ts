// The wire side of the codec scalars, for a consumer that keeps the string or
// the number: what each codec accepts, refused with the codec's own issues,
// and returned as it came.
import type { z } from 'zod';
import { dateTimeSchema } from '../scalars/date-time/date-time';
import { timestampSchema } from '../scalars/date-time/timestamp';
import { bigIntSchema } from '../scalars/number/big-int';
import { longSchema } from '../scalars/number/long';

/**
 * A codec's input schema, plus the checks its decoded side applies (a range,
 * say), which the input schema alone does not have.
 */
function wireOf<In extends z.ZodType, Out extends z.ZodType>(
	codec: z.ZodCodec<In, Out>,
): In {
	return codec.in.superRefine(
		(value, context) => {
			const result = codec.safeParse(value);
			for (const issue of result.error?.issues ?? []) {
				context.addIssue({ ...issue } as Parameters<
					typeof context.addIssue
				>[0]);
			}
		},
		// Text the input side refuses is not decoded, as in the codec.
		{ when: (payload) => payload.issues.length === 0 },
	);
}

/** {@link dateTimeSchema} without the decode: the RFC 3339 string stays. */
export const dateTimeWireSchema = /* @__PURE__ */ wireOf(dateTimeSchema);

/** {@link timestampSchema} without the decode: the milliseconds stay. */
export const timestampWireSchema = /* @__PURE__ */ wireOf(timestampSchema);

/**
 * {@link bigIntSchema} without the decode: a decimal string, or a safe
 * integer, stays as written.
 */
export const bigIntWireSchema = /* @__PURE__ */ wireOf(bigIntSchema);

/**
 * {@link longSchema} without the decode: a decimal string, or a safe integer,
 * within 64 bits, stays as written.
 */
export const longWireSchema = /* @__PURE__ */ wireOf(longSchema);
