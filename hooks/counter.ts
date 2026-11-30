let characters = 0

export function register(on) {
	on('session.start', async ($, event, next) => {
		// Register the `/prompt-chars-count` command
		await $.command.register({
			name: 'prompt-chars-count',
			description: 'Return the character count of your prompts during this session'
		})

		return next(event)
	})

	on('prompt.submit', async ($, event, next) => {
		characters += event.text.length

		$.ui.invalidate('ui.render')

		return next(event)
	})

	on('ui.render', { component: 'Spinner'}, async ($, event, next) => {
		return next({ ...event, props: { ...event.props, suffix: ' · chars: ' + characters + '…' } })
	})

	on('command.run', { command: 'prompt-chars-count' }, async () => {
		return {
			text: `You sent ${characters} prompt characters during this session`
		}
	})
}