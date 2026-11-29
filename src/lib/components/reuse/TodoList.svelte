<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import CheckIcon from '@lucide/svelte/icons/circle-check';

	let { todos, onmarkdone, max_length = 80 }: {
		todos: Todo[];
		onmarkdone?: (todo_id: string) => void;
		max_length?: number;
	} = $props();

	function truncate(text: string) {
		return text.length > max_length ? `${text.slice(0, max_length).trimEnd()}...` : text;
	}
</script>

{#if todos.length > 0}
	<ul class="flex flex-col gap-2">
		{#each todos as todo (todo.id)}
			<li>
				<Card.Root size="sm" class="w-full">
					<Card.Content class="flex items-center justify-between gap-4">
						<a
							href="/todo/{todo.id}"
							title={todo.desc}
							class="min-w-0 flex-1 break-words hover:underline"
						>
							{truncate(todo.desc)}
						</a>
						{#if onmarkdone}
							<Button size="sm" variant="outline" onclick={() => onmarkdone(todo.id)}>
								Mark done
							</Button>
						{:else}
							<CheckIcon class="text-primary size-5 shrink-0" aria-label="Completed" />
						{/if}
					</Card.Content>
				</Card.Root>
			</li>
		{/each}
	</ul>
{:else}
	<p class="text-muted-foreground">No to-do items.</p>
{/if}
