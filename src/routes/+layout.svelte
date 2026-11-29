<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { page } from '$app/state';
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import AppSidebar from '#lib/components/reuse/AppSidebar.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const show_sidebar = $derived(page.route.id !== '/' && page.route.id !== null);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{#if show_sidebar}
	<Sidebar.Provider>
		<AppSidebar />
		<Sidebar.Inset>
			<header class="flex h-12 items-center border-b px-2">
				<Sidebar.Trigger />
			</header>
			<main class="p-4">
				{@render children()}
			</main>
		</Sidebar.Inset>
	</Sidebar.Provider>
{:else}
	{@render children()}
{/if}
