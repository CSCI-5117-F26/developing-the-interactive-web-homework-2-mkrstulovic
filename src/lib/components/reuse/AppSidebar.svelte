<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import { Switch } from '#lib/components/ui/switch/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import CategoryFilter from '#lib/components/reuse/CategoryFilter.svelte';
	import SignOut from '#lib/components/reuse/SignOut.svelte';

	const show_done = $derived(page.url.pathname.startsWith('/done'));
	const base_url = $derived(show_done ? 'done' : 'todos');

	function toggle_done(checked: boolean) {
		const category = page.params.category;
		const target = checked ? 'done' : 'todos';
		goto(category ? `/${target}/${encodeURIComponent(category)}` : `/${target}`);
	}
</script>

<Sidebar.Root>
	<Sidebar.Header>
		<a href="/todos" class="text-primary px-2 py-1 text-xl font-bold">To-Do or Not To-Do</a>
	</Sidebar.Header>
	<Sidebar.Separator />
	<Sidebar.Content>
		<Sidebar.Group>
			<Sidebar.GroupContent>
				<div class="flex items-center justify-between px-2">
					<Label for="show-done">Show completed</Label>
					<Switch id="show-done" checked={show_done} onCheckedChange={toggle_done} />
				</div>
			</Sidebar.GroupContent>
		</Sidebar.Group>
		<CategoryFilter {base_url} />
	</Sidebar.Content>
	<Sidebar.Footer>
		<SignOut />
	</Sidebar.Footer>
</Sidebar.Root>
