<script lang="ts">
	import { Button } from "#lib/components/ui/button/index.ts";
  import * as Field from "#lib/components/ui/field/index.js";
	import Textarea from "#lib/components/ui/textarea/textarea.svelte";
  import { Switch } from "#lib/components/ui/switch/index.js";
  import { untrack } from "svelte";
  import { afterNavigate, goto } from "$app/navigation";
  import ArrowLeftIcon from "@lucide/svelte/icons/arrow-left";
	import * as Select from "#lib/components/ui/select/index.ts";
  const {data} = $props();
  let todo = $state(untrack(() => ({ ...data.todos }) as Todo));
  $effect.pre(() => {
    todo = { ...data.todos } as Todo;
  });
  const categories = $derived(data.categories);

  const options = $derived(categories.map((cat: Category) => cat.name));

  async function edit_todo(event: SubmitEvent) {
    event.preventDefault();
    const res = await fetch(`/todo/${todo.id}`, {
      method: 'PATCH',
      body: JSON.stringify({edit_todo: todo}),
      headers: { 'Content-Type': 'application/json' }
    });
    const result = await res.json();
  }

  let came_from_app = $state(false);
  afterNavigate(({ from }) => {
    came_from_app = from !== null;
  });

  function go_back() {
    if (came_from_app) history.back();
    else goto('/todos');
  }
</script>
<Button variant="ghost" class="mb-4" onclick={go_back}>
  <ArrowLeftIcon />
  Back
</Button>
<div class="w-full max-w-md">
  <form onsubmit={edit_todo}>
    <Field.Group>
      <Field.Set>
        <Field.Legend class="text-primary">See this to-do's details!</Field.Legend>
        <Field.Description>Edit the task description, category, and completeness of your to-do!</Field.Description>
        <Field.Group>
          <Field.Field>
            <Field.Label for="todo-desc">To-Do Description:</Field.Label>
            <Textarea id="todo-desc" placeholder="Enter to-do text here..." maxlength={500} bind:value={todo.desc} />
            <Field.Description>Edit to-do description.</Field.Description>
          </Field.Field>
          <Field.Field>
            <Field.Label for="todo-cat">Category:</Field.Label>
            <Select.Root
              type="single"
              name="todo-cat"
              items={options.map((opt: string) => ({ value: opt, label: opt }))}
              bind:value={() => todo.category ?? '', (v) => (todo.category = v || null)}
            >
              <Select.Trigger class="w-full max-w-48">
                <Select.Value placeholder="Select a category" />
              </Select.Trigger>
              <Select.Content>
                <Select.Group>
                  <Select.Label>Categories:</Select.Label>
                  {#each options as opt (opt)}
                    <Select.Item value={opt} label={opt}>
                      {opt}
                    </Select.Item>
                  {/each}
                </Select.Group>
              </Select.Content>
            </Select.Root>
            <Field.Description>Change to-do category.</Field.Description>
          </Field.Field>
          <Field.Field orientation="horizontal">
            <Switch id="todo-comp" bind:checked={todo.done} />
            <Field.Content>
              <Field.Label for="todo-comp">Complete?</Field.Label>
              <Field.Description>Mark done/incomplete.</Field.Description>
            </Field.Content>
          </Field.Field>
        </Field.Group>
      </Field.Set>
      <Field.Field orientation="horizontal">
        <Button type="submit">Save Changes</Button>
      </Field.Field>
    </Field.Group>
  </form>
</div>
