// `scalarExportNames` is read by code generators to write an `import`.
import { expect, test } from 'bun:test';
import * as root from '../index';
import { scalarExportNames, scalarSchemas } from './index';

test('names the export that holds each schema, in the same order', () => {
	expect(Object.keys(scalarExportNames)).toEqual(Object.keys(scalarSchemas));
	const exports: Record<string, unknown> = root;
	for (const [name, exportName] of Object.entries(scalarExportNames)) {
		expect(exports[exportName]).toBe(
			(scalarSchemas as Record<string, unknown>)[name],
		);
	}
	const literal: 'ibanSchema' = scalarExportNames.IBAN;
	expect(literal).toBe('ibanSchema');
});
