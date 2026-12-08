<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Button from '#lib/components/ui/button/button.svelte';
	import * as Card from '#lib/components/ui/card/index.ts';
</script>

<main class="flex min-h-screen items-center justify-center p-4">
	<Card.Root class="w-full max-w-sm">
		<Card.Header>
			<Card.Title>{page.status}</Card.Title>
			<Card.Description>
				{page.status === 404 ? 'Page not found.' : (page.error?.message ?? 'Something went wrong.')}
			</Card.Description>
		</Card.Header>
		<Card.Content>
			<Button href={resolve('/todos')} class="w-full">Back to To-Dos</Button>
		</Card.Content>
	</Card.Root>
</main>