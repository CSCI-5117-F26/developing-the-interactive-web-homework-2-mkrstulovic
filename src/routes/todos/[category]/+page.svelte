<script lang="ts">
  import TodoList from "#lib/components/reuse/TodoList.svelte";
  import { authClient } from "#lib/auth.client.ts";
	import { refreshAll } from "$app/navigation";
  import Textarea from "#lib/components/ui/textarea/textarea.svelte";
	import Button from "#lib/components/ui/button/button.svelte";
  const session = authClient.useSession();
  const { data, params } = $props();
  let todos = $derived(data.todos)
  let category = $derived(params.category);
  
  let todo_to_add = $state('');

  async function add_todo() {
    const res = await fetch(`/todos`, {
      method: 'PATCH',
      body: JSON.stringify({todo_to_add, category}),
      headers: { 'Content-Type': 'application/json' }
    });
    const result = await res.json();
    refreshAll();
  }
  async function mark_todo_done(todo_id: string) {
    const res = await fetch(`/todos`, {
      method: 'PATCH',
      body: JSON.stringify({mark_done: todo_id}),
      headers: { 'Content-Type': 'application/json' }
    });
    const result = await res.json();
    refreshAll();
  }
</script>

<h1 class="text-primary text-center text-xl font-bold">To-Do or Not To-Do</h1>
<p class="text-accent text-center">See your unfinished to-dos and add new ones!</p>
<h2>Hi {$session?.data?.user?.name}! This is what you need to do:</h2>

<div>
  <Textarea class="mt-2 mb-2" placeholder="Add a new to-do item here..." maxlength={500} bind:value={todo_to_add} />
  <Button class="mb-10" onclick={add_todo} >Add New To-Do</Button>
</div>

<TodoList {todos} onmarkdone={mark_todo_done} />
