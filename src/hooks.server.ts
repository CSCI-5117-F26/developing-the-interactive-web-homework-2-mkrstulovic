import { auth } from "#lib/auth.server.js";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/env";
import { redirect } from '@sveltejs/kit';

const PUBLIC_ROUTES = new Set(['/', '/api/login']);

export async function handle({ event, resolve }) {

  const session = await auth.api.getSession({
    headers: event.request.headers,
  });

  if (session) {
    event.locals.session = session.session;
    event.locals.user = session.user;
  }

  const isAuthApi = event.url.pathname.startsWith('/api/auth');

  if (!isAuthApi && !event.locals.user && !PUBLIC_ROUTES.has(event.route.id ?? '')) {
		redirect(303, '/');
	}

  //If logged in and accessing root, redirect to todos
  if (event.locals.user && event.route.id === '/') {
    redirect(303, '/todos');
  }

  return svelteKitHandler({ event, resolve, auth, building });
}
