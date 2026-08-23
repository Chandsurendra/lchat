import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database, ProfileRow } from '#lib/database.types';

type Client = SupabaseClient<Database>;

export async function getProfile(client: Client, userId: string): Promise<ProfileRow | null> {
	const { data } = await client.from('profiles').select('*').eq('id', userId).single();
	return data;
}

/**
 * Sanitizes a search query string for safe interpolation into PostgREST .or() filter expressions.
 * Strips PostgREST control characters (commas and parentheses) to prevent syntax manipulation/injection
 * and escapes SQL ILIKE wildcards (%, _, \).
 */
export function sanitizeSearchQuery(query: string): string {
	return query
		.trim()
		.replace(/[,()]/g, '')
		.replace(/[%_\\]/g, '\\$&');
}

export async function searchProfiles(
	client: Client,
	query: string,
	limit = 12
): Promise<ProfileRow[]> {
	const sanitized = sanitizeSearchQuery(query);
	if (!sanitized) return [];
	const { data } = await client
		.from('profiles')
		.select('*')
		.or(`username.ilike.%${sanitized}%,display_name.ilike.%${sanitized}%`)
		.order('username')
		.limit(limit);
	return data ?? [];
}

export async function updateProfile(client: Client, userId: string, patch: Partial<ProfileRow>) {
	return client.from('profiles').update(patch).eq('id', userId);
}

export async function upsertProfile(client: Client, profile: ProfileRow) {
	return client.from('profiles').upsert(profile);
}

export async function setPresence(
	client: Client,
	userId: string,
	status: 'online' | 'offline' | 'away'
) {
	return client
		.from('profiles')
		.update({ status, last_seen: new Date().toISOString() })
		.eq('id', userId);
}
