<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { authClient } from '#lib/auth-client.ts';
	import Button from '#lib/components/ui/button/button.svelte';
	import Input from '#lib/components/ui/input/input.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	async function signOut() {
		await authClient.signOut();
		await goto(resolve('/'));
	}
</script>

<main class="mx-auto max-w-xl space-y-6 p-6">
	<header class="flex items-center justify-between">
		<h1 class="text-2xl font-semibold">To-Dos: {data.category}</h1>
		<div class="flex items-center gap-3">
			<a href={resolve('/todos')} class="text-sm underline">All To-Dos</a>
			<a href={resolve('/done/[category]', { category: data.category })} class="text-sm underline">
				Done
			</a>
			<Button variant="outline" size="sm" onclick={signOut}>Log out</Button>
		</div>
	</header>

	<form method="POST" action="?/create" use:enhance class="flex gap-2">
		<Input name="text" placeholder="Add a to-do in {data.category}..." required />
		<Button type="submit">Add</Button>
	</form>

	{#if form?.error}
		<p class="text-sm text-red-600">{form.error}</p>
	{/if}

	{#if data.todos.length === 0}
		<p class="text-sm text-muted-foreground">No to-dos in this category yet.</p>
	{:else}
		<ul class="space-y-2">
			{#each data.todos as todo (todo.id)}
				<li class="flex items-center justify-between gap-3 rounded-md border p-3">
					<a
						href={resolve('/todo/[id]', { id: todo.id })}
						class="min-w-0 flex-1 truncate hover:underline"
					>
						{todo.text}
					</a>
					<form method="POST" action="?/markDone" use:enhance>
						<input type="hidden" name="id" value={todo.id} />
						<Button type="submit" variant="outline" size="sm">Done</Button>
					</form>
				</li>
			{/each}
		</ul>
	{/if}
</main>