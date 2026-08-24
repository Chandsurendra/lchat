import { describe, test, expect } from 'bun:test';
import { sanitizeSearchQuery } from './profiles.service';

describe('sanitizeSearchQuery', () => {
	test('should return trimmed search query when no special characters are present', () => {
		expect(sanitizeSearchQuery('  alice  ')).toBe('alice');
	});

	test('should escape SQL ILIKE wildcard characters', () => {
		expect(sanitizeSearchQuery('user%name')).toBe('user\\%name');
		expect(sanitizeSearchQuery('user_name')).toBe('user\\_name');
		expect(sanitizeSearchQuery('user\\name')).toBe('user\\\\name');
	});

	test('should strip PostgREST reserved delimiter characters', () => {
		expect(sanitizeSearchQuery('alice,bob')).toBe('alicebob');
		expect(sanitizeSearchQuery('func()')).toBe('func');
		expect(sanitizeSearchQuery('foo(bar,baz)')).toBe('foobarbaz');
	});

	test('should handle combinations of wildcards and delimiters', () => {
		expect(sanitizeSearchQuery('admin%,(test_user)')).toBe('admin\\%test\\_user');
	});

	test('should return empty string if query is only whitespace or stripped characters', () => {
		expect(sanitizeSearchQuery('   ')).toBe('');
		expect(sanitizeSearchQuery('(),,,')).toBe('');
	});
});
