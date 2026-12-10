import { defineConfig } from 'vite-plus'

export default defineConfig({
	lint: {
		jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
		rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
		options: { typeAware: true, typeCheck: true }
	},
	fmt: {
		useTabs: true,
		singleQuote: true,
		trailingComma: 'none',
		semi: false,
		printWidth: 80,
		sortPackageJson: false,
		sortTailwindcss: {},
		astro: {},
		ignorePatterns: []
	}
})
