import { test, expect } from 'claude-code/testing'

// `characters` lives at module level and is shared between tests, so the tests below
// compare against the count before and after instead of an absolute value.
async function readCharacters($: any): Promise<number> {
	const answer = await $.command.run({ command: 'prompt-chars-count', args: '' })
	const match = answer.text.match(/You sent (\d+) prompt characters/)

	return match ? Number(match[1]) : NaN
}

test('Prompt received', async ($, on) => {
	on('prompt.submit', async ($, event) => { return { text: event.text}})
	
	await $.prompt.submit({text: 'Hi! This a test! Smile dude!'})

	const answer = await $.command.run({ command: 'prompt-chars-count', args: '' })
	expect(answer.text).toBe('You sent 28 prompt characters during this session')
})

test('Characters accumulate across several prompts', async ($, on) => {
	on('prompt.submit', async ($, event) => { return { text: event.text } })

	const before = await readCharacters($)

	await $.prompt.submit({ text: 'First prompt' })   // 12 characters
	await $.prompt.submit({ text: 'Second one' })     // 10 characters

	const after = await readCharacters($)
	expect(after - before).toBe(22)
})

test('Empty prompt and /prompt-chars-count itself do not add characters', async ($, on) => {
	on('prompt.submit', async ($, event) => { return { text: event.text } })

	const before = await readCharacters($)

	await $.prompt.submit({ text: '' })
	await readCharacters($)
	await readCharacters($)

	const after = await readCharacters($)
	expect(after).toBe(before)
})