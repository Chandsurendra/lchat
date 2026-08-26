import { describe, test, expect } from 'bun:test';
import { sanitizeSearchQuery } from './profiles.service';

describe('sanitizeSearchQuery', () => {
	test('should trim whitespace', () => {
		expect(sanitizeSearchQuery('  alice  ')).toBe('alice');
	});

	test('should return empty string if query is only whitespace', () => {
		expect(sanitizeSearchQuery('   ')).toBe('');
	});

	test('should escape SQL ILIKE wildcard characters', () => {
		expect(sanitizeSearchQuery('user%name')).toBe('user\\%name');
		expect(sanitizeSearchQuery('user_name')).toBe('user\\_name');
		expect(sanitizeSearchQuery('user\\name')).toBe('user\\\\name');
	});

	test('should strip PostgREST filter control characters', () => {
		expect(sanitizeSearchQuery('alice,bob')).toBe('alicebob');
		expect(sanitizeSearchQuery('user(name)')).toBe('username');
		expect(sanitizeSearchQuery('in.(1,2,3)')).toBe('in.123');
	});

	test('should handle combined wildcards and PostgREST control characters', () => {
		expect(sanitizeSearchQuery('  %admin%,(select_all)  ')).toBe('\\%admin\\%select\\_all');
	});
});
