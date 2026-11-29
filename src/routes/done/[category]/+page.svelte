<script lang="ts">
  import TodoList from "#lib/components/reuse/TodoList.svelte";
  import { authClient } from "#lib/auth.client.ts";
  const session = authClient.useSession();
  const {data} = $props();
  let todos = $derived(data.todos);

</script>

<h1 class="text-primary text-center text-xl font-bold">To-Do or Not To-Do</h1>
<p class="text-accent text-center">See how far you've come!</p>
<h2 class="mb-2">Hi {$session?.data?.user?.name}! This is what you DON'T need to do (you've already done it!):</h2>

<TodoList {todos} />
