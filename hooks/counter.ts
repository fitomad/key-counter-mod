let taps = 0

export function register(on) {
	on('session.start', async ($, event, next) => {
		// Register the `/keys` command
		await $.command.register({
			name: 'keys',
			description: 'Return tap count during this session (alias)'
		})

		return next(event)
	})

	on('prompt.submit', async ($, event, next) => {
		taps += event.text.length

		$.ui.invalidate('ui.render')

		return next(event)
	})

	on('ui.render', { component: 'Spinner'}, async ($, event, next) => {
		return next({ ...event, props: { ...event.props, suffix: ' · taps: ' + taps + '…' } })
	})

	on('command.run', { command: 'keys' }, async () => {
		return {
			text: `You pressed ${taps} taps during this session`
		}
	})
}