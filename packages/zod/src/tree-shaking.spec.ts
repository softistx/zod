// Importing one scalar must cost that scalar, not all of them. Reads dist/:
// run `bun run build` first.
import { afterAll, expect, test } from 'bun:test';
import { rm } from 'node:fs/promises';
import { join } from 'node:path';

const entries: string[] = [];
afterAll(() => Promise.all(entries.map((file) => rm(file, { force: true }))));

async function bundleSize(code: string): Promise<number> {
	const entry = join(
		import.meta.dir,
		`../.tree-shaking-${entries.length}.tmp.js`,
	);
	entries.push(entry);
	await Bun.write(entry, code);
	const result = await Bun.build({
		entrypoints: [entry],
		minify: true,
		target: 'browser',
	});
	return (await result.outputs[0]?.text())?.length ?? Number.NaN;
}

test('one scalar bundles close to zod alone', async () => {
	const [zod, one, all] = await Promise.all([
		bundleSize("import { z } from 'zod'; console.log(z.uuid())"),
		bundleSize(
			"import { ibanSchema } from './dist/index.js'; console.log(ibanSchema)",
		),
		bundleSize(
			"import { scalarSchemas } from './dist/index.js'; console.log(scalarSchemas)",
		),
	]);
	expect(one - zod).toBeLessThan(5_000);
	expect(all - zod).toBeGreaterThan(20_000);
});
