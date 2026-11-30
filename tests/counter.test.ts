import { test, expect } from 'claude-code/testing'

test('Prompt received', async ($, on) => {
	on('prompt.submit', async ($, event) => { return { text: event.text}})
	
	await $.prompt.submit({text: 'Hi! This a test! Smile dude!'})

	const answer = await $.command.run({ command: 'keys', args: '' })
	expect(answer.text).toBe('You pressed 28 taps during this session')
})