module.exports = {
	apps: [
		{
			name: 'MANAGE',
			script: 'yarn',
			args: 'start',
			watch: true,
			ignore_watch: ['extensions', 'node_modules', 'uploads'],
		},
	],
}
