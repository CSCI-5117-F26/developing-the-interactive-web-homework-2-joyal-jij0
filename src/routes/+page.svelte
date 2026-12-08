<script lang="ts">
	import { authClient } from '#lib/auth-client.ts';
    import Button from '#lib/components/ui/button/button.svelte';
	import * as Card from '#lib/components/ui/card/index.ts';

	let loading = $state(false);

	async function signInWithGitHub() {
		loading = true;
		await authClient.signIn.social({
			provider: 'github',
			callbackURL: '/todos'
		});
	}
</script>

<main class="flex min-h-screen items-center justify-center p-4">
	<Card.Root class="w-full max-w-sm">
		<Card.Header>
			<Card.Title>Joyal's To-Do App</Card.Title>
			<Card.Description>Sign in to manage your to-do list.</Card.Description>
		</Card.Header>
		<Card.Content>
			<Button class="w-full" onclick={signInWithGitHub} disabled={loading}>
				{loading ? 'Redirecting...' : 'Sign in with GitHub'}
			</Button>
		</Card.Content>
	</Card.Root>
</main>