<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { authClient } from '#lib/auth-client.ts';
	import Badge from '#lib/components/ui/badge/badge.svelte';
	import Button from '#lib/components/ui/button/button.svelte';
	import { buttonVariants } from '#lib/components/ui/button/index.ts';
	import Input from '#lib/components/ui/input/input.svelte';
	import * as Popover from '#lib/components/ui/popover/index.ts';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	async function signOut() {
		await authClient.signOut();
		await goto(resolve('/'));
	}
</script>

<main class="mx-auto max-w-xl space-y-6 p-6">
	<header class="flex items-center justify-between">
		<h1 class="text-2xl font-semibold">To-Dos</h1>
		<div class="flex items-center gap-3">
			<a href={resolve('/done')} class="text-sm underline">Done</a>

			<Popover.Root>
				<Popover.Trigger class={buttonVariants({ variant: 'outline', size: 'sm' })}>
					Categories
				</Popover.Trigger>
				<Popover.Content align="end" class="w-64 space-y-3">
					<h2 class="text-sm font-medium">Manage categories</h2>

					{#if data.categories.length === 0}
						<p class="text-sm text-muted-foreground">No categories yet.</p>
					{:else}
						<ul class="space-y-1">
							{#each data.categories as cat (cat.id)}
								<li class="flex items-center justify-between text-sm">
									<span class="truncate">{cat.name}</span>
									<form method="POST" action="?/deleteCategory" use:enhance>
										<input type="hidden" name="name" value={cat.name} />
										<button
											type="submit"
											class="text-xs text-muted-foreground hover:text-red-600"
											aria-label="Delete {cat.name}"
										>
											Delete
										</button>
									</form>
								</li>
							{/each}
						</ul>
					{/if}

					<form method="POST" action="?/createCategory" use:enhance class="flex gap-2">
						<Input name="name" placeholder="New category" required />
						<Button type="submit" size="sm">Add</Button>
					</form>

					{#if form?.categoryError}
						<p class="text-sm text-red-600">{form.categoryError}</p>
					{/if}
				</Popover.Content>
			</Popover.Root>

			<Button variant="outline" size="sm" onclick={signOut}>Log out</Button>
		</div>
	</header>

	{#if data.categories.length > 0}
		<nav class="flex flex-wrap items-center gap-2">
			<Badge>All</Badge>
			{#each data.categories as cat (cat.id)}
				<Badge href={resolve('/todos/[category]', { category: cat.name })} variant="outline">
					{cat.name}
				</Badge>
			{/each}
		</nav>
	{/if}

	<form method="POST" action="?/create" use:enhance class="flex gap-2">
		<Input name="text" placeholder="Add a new to-do..." required />
		{#if data.categories.length > 0}
			<select
				name="category"
				aria-label="Category"
				class="rounded-md border bg-background px-2 text-sm"
			>
				<option value="">No category</option>
				{#each data.categories as cat (cat.id)}
					<option value={cat.name}>{cat.name}</option>
				{/each}
			</select>
		{/if}
		<Button type="submit">Add</Button>
	</form>

	{#if form?.error}
		<p class="text-sm text-red-600">{form.error}</p>
	{/if}

	{#if data.todos.length === 0}
		<p class="text-sm text-muted-foreground">No to-dos yet.</p>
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
					{#if todo.category}
						<Badge variant="outline">{todo.category}</Badge>
					{/if}
					<form method="POST" action="?/markDone" use:enhance>
						<input type="hidden" name="id" value={todo.id} />
						<Button type="submit" variant="outline" size="sm">Done</Button>
					</form>
				</li>
			{/each}
		</ul>
	{/if}
</main>