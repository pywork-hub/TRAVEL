module.exports = {
	apps: [
		{
			name: 'DEPLOY',
			script: 'yarn',
			args: 'start',
			watch: true,
			ignore_watch: ['src', 'node_modules', '.next/cache'],
		},
	],
}
