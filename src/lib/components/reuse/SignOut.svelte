<script lang="ts">
  import { goto } from "$app/navigation";
  import { resolve } from "$app/paths";
  import { Button } from "#lib/components/ui/button/index.js";
  import LogOutIcon from "@lucide/svelte/icons/log-out";

  async function signOut() {
    const response = await fetch('/api/login', { method: 'DELETE' });
    if (response.ok) {
      goto(resolve('/'));
    } else {
      const { message } = await response.json();
      alert(message);
    }
  }
</script>

<Button variant="outline" class="w-full" onclick={signOut}>
  <LogOutIcon />
  Sign Out
</Button>
