import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database, ProfileRow } from '#lib/database.types';

type Client = SupabaseClient<Database>;

export async function getProfile(client: Client, userId: string): Promise<ProfileRow | null> {
	const { data } = await client.from('profiles').select('*').eq('id', userId).single();
	return data;
}

/**
 * Sanitizes search input by stripping PostgREST control characters (commas, parentheses)
 * and escaping SQL ILIKE wildcards (%, _, \) to prevent PostgREST syntax errors and filter injection.
 */
export function sanitizeSearchQuery(query: string): string {
	return query
		.trim()
		.replace(/[(),]/g, '')
		.replace(/\\/g, '\\\\')
		.replace(/%/g, '\\%')
		.replace(/_/g, '\\_');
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
