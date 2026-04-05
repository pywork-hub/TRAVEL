module.exports = {
	apps: [
		{
			name: 'SERVER',
			script: 'yarn',
			args: 'start',
			watch: true,
			ignore_watch: ['src', 'node_modules', 'dist'],
		},
	],
}
