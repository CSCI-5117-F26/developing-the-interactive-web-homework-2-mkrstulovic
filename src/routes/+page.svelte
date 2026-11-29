<script lang="ts">
  import { authClient } from "#lib/auth.client.ts";
  import * as Card from "#lib/components/ui/card/index.ts";
  import { goto } from "$app/navigation";
  import { resolve } from "$app/paths";
	import { Toggle } from "#lib/components/ui/toggle/index.js";
	import Input from "#lib/components/ui/input/input.svelte";
  import * as Field from "#lib/components/ui/field/index.js";
  import { Button } from "#lib/components/ui/button/index.js";
  
  let name = $state('');
  let email = $state('');
  let password = $state('');
  let create = $state(false);
  
  const session = authClient.useSession();
  const label = $derived(create ? "Existing User": "Create New Account" );

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, create })
    });
    if (response.ok) {
      goto(resolve('/todos'));
    } else {
      const { message } = await response.json();
      alert(message);
    }
  }
</script>
<div class="flex justify-center mt-40">
  <Card.Root class="w-full max-w-md">
    <Card.Header class="text-center">
      <Card.Title class="text-primary text-3xl font-bold">To-Do or Not To-Do</Card.Title>
      <Card.Description>
        What a Question?! A website for tracking all the thing you need to do an all the things you've already done.
      </Card.Description>
    </Card.Header>
    <Card.Content>
      <div class="text-center">
        <Toggle variant="outline" aria-label="Toggle create user" bind:pressed={create}>
          {label}
        </Toggle>
      </div>
      <div class="w-full max-w-md">
        <form onsubmit={submit}>
          <Field.Group>
            <Field.Set>
              <Field.Legend>{create ? 'Please Sign Up' : 'Please Log In'}</Field.Legend>
              <Field.Description>
                {create ? 'Enter your unique email, password, and username.' : 'Enter your username and password.' }</Field.Description>
              <Field.Group>
                {#if create}
                <Field.Field>
                  <Field.Label for="sign-up-username">Username:</Field.Label>
                  <Input id="sign-up-username" placeholder='Username' bind:value={name} required />
                  <Field.Description>Enter your username.</Field.Description>
                </Field.Field>
                {/if}
                <Field.Field>
                  <Field.Label for="email">Email:</Field.Label>
                  <Input id="email" placeholder='Email' bind:value={email} required />
                  <Field.Description>Enter your email.</Field.Description>
                </Field.Field>
                <Field.Field>
                  <Field.Label for="password">Password:</Field.Label>
                  <Input id="password" placeholder='Password' bind:value={password} required />
                  <Field.Description>Enter your password.</Field.Description>
                </Field.Field>
              </Field.Group>
            </Field.Set>
            <Field.Field orientation="horizontal">
              <Button type="submit">{create ? 'Sign Up' : 'Log In'}</Button>
            </Field.Field>
          </Field.Group>
        </form>
      </div>
    </Card.Content>
  </Card.Root>
</div>



