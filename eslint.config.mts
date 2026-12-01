import obsidianmd from 'eslint-plugin-obsidianmd';
import globals from 'globals';
import { globalIgnores, defineConfig } from 'eslint/config';
import manifestJson from './manifest.json' with { type: 'json' };

const manifest = manifestJson as { id: string };

export default defineConfig(
	globalIgnores([
		'node_modules',
		'dist',
		'esbuild.config.mjs',
		'version-bump.mjs',
		'versions.json',
		'main.js',
		'package.json',
		'package-lock.json',
		'tsconfig.json',
	]),
	{
		languageOptions: {
			globals: {
				...globals.browser,
			},
			parserOptions: {
				projectService: {
					allowDefaultProject: ['eslint.config.mts', 'manifest.json'],
				},
				tsconfigRootDir: import.meta.dirname,
				extraFileExtensions: ['.json'],
			},
		},
	},
	...obsidianmd.configs.recommended,
	// The sample plugin itself keeps the sample names and sample code that these
	// rules exist to catch, so they are off only while `manifest.json` still has
	// the template's id. Once you change the id for your own plugin, they apply
	// and point at whatever sample code is left. You can delete this block.
	...(manifest.id === 'sample-plugin'
		? [
				{
					files: ['src/**/*.ts'],
					rules: {
						'obsidianmd/sample-names': 'off',
						'obsidianmd/no-sample-code': 'off',
						// Reports the `console.log` in the sample interval.
						'obsidianmd/rule-custom-message': 'off',
					},
				},
			]
		: []),
);
