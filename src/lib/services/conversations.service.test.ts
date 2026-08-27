import { describe, test, expect } from 'bun:test';
import { sortConversations } from './conversations.service';
import type { Conversation } from '#lib/types';

describe('Conversation sorting optimization', () => {
	test('should sort conversations by updated_at timestamp in descending order', () => {
		const mockConversations = [
			{ id: '1', updated_at: '2025-01-01T10:00:00Z' },
			{ id: '2', updated_at: '2025-01-02T12:00:00Z' },
			{ id: '3', updated_at: '2025-01-01T15:00:00Z' }
		] as Conversation[];

		const sorted = sortConversations(mockConversations);

		expect(sorted.map((c) => c.id)).toEqual(['2', '3', '1']);
	});
});
