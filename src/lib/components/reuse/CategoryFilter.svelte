<script lang="ts">
	import { onMount } from 'svelte';
	import { goto, refreshAll } from '$app/navigation';
	import { page } from '$app/state';
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import RefreshCwIcon from '@lucide/svelte/icons/refresh-cw';
	import TrashIcon from '@lucide/svelte/icons/trash-2';
	import PlusIcon from '@lucide/svelte/icons/plus';

	let { onchange, base_url }: { onchange?: (categories: Category[]) => void; base_url: string } =
		$props();

	let categories = $state<Category[]>([]);
	let new_category = $state('');
	let loading = $state(true);
	let error_msg = $state('');

	const active_category = $derived(page.params.category ?? null);

	export async function reload() {
		loading = true;
		error_msg = '';
		try {
			const res = await fetch('/api/categories');
			if (!res.ok) throw new Error(`Failed to load categories (${res.status})`);
			const result = await res.json();
			categories = result.categories;
		} catch (e) {
			error_msg = (e as Error).message;
		} finally {
			loading = false;
		}
	}

	async function add_category(e: SubmitEvent) {
		e.preventDefault();
		const name = new_category.trim();
		if (!name) return;
		error_msg = '';

		if (categories.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
			return (error_msg = `A category named "${name}" already exists`);
		}

		const res = await fetch('/api/categories', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
			body: JSON.stringify({ name })
		});
		if (!res.ok) {
			const body = await res.json().catch(() => null);
			return (error_msg = body?.message ?? 'Could not add category');
		}

		const result = await res.json();
		categories.push(result.category);
		new_category = '';
		onchange?.(categories);
	}

	async function delete_category(name: string) {
		error_msg = '';
		const res = await fetch('/api/categories', {
			method: 'DELETE',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ name })
		});
		if (!res.ok) return (error_msg = 'Could not delete category');

		categories = categories.filter((c) => c.name !== name);
		onchange?.(categories);
		if (active_category === name) {
			await goto(`/${base_url}`);
		} else {
			refreshAll();
		}
	}

	onMount(reload);
</script>

<Sidebar.Group>
	<Sidebar.GroupLabel>Categories</Sidebar.GroupLabel>
	<Sidebar.GroupAction title="Refresh categories" onclick={reload}>
		<RefreshCwIcon />
		<span class="sr-only">Refresh categories</span>
	</Sidebar.GroupAction>
	<Sidebar.GroupContent>
		<form class="flex gap-1 px-2 pb-2" onsubmit={add_category}>
			<Sidebar.Input placeholder="New category..." maxlength={50} bind:value={new_category} />
			<Sidebar.MenuAction
				type="submit"
				class="static size-8"
				title="Create category"
				disabled={!new_category.trim()}
			>
				<PlusIcon />
				<span class="sr-only">Create category</span>
			</Sidebar.MenuAction>
		</form>

		{#if error_msg}
			<p role="alert" class="text-destructive px-2 pb-2 text-xs">{error_msg}</p>
		{/if}

		<Sidebar.Menu>
			<Sidebar.MenuItem>
				<Sidebar.MenuButton isActive={!active_category}>
					{#snippet child({ props })}
						<a href="/{base_url}" {...props}><span>All</span></a>
					{/snippet}
				</Sidebar.MenuButton>
			</Sidebar.MenuItem>

			{#if loading}
				{#each { length: 3 } as _}
					<Sidebar.MenuItem><Sidebar.MenuSkeleton /></Sidebar.MenuItem>
				{/each}
			{:else if categories.length === 0}
				<p class="text-muted-foreground px-2 py-1 text-xs">No categories yet</p>
			{:else}
				{#each categories as category (category.id)}
					<Sidebar.MenuItem>
						<Sidebar.MenuButton isActive={active_category === category.name}>
							{#snippet child({ props })}
								<a href="/{base_url}/{encodeURIComponent(category.name)}" {...props}>
									<span>{category.name}</span>
								</a>
							{/snippet}
						</Sidebar.MenuButton>
						<Sidebar.MenuAction
							showOnHover
							title="Delete {category.name}"
							onclick={() => delete_category(category.name)}
						>
							<TrashIcon />
							<span class="sr-only">Delete {category.name}</span>
						</Sidebar.MenuAction>
					</Sidebar.MenuItem>
				{/each}
			{/if}
		</Sidebar.Menu>
	</Sidebar.GroupContent>
</Sidebar.Group>
