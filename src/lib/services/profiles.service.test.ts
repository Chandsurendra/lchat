import { describe, test, expect } from 'bun:test';
import { sanitizeSearchQuery } from './profiles.service';

describe('sanitizeSearchQuery', () => {
	test('should preserve standard search queries and trim whitespace', () => {
		expect(sanitizeSearchQuery('  alice  ')).toBe('alice');
		expect(sanitizeSearchQuery('john_doe')).toBe('john\\_doe');
		expect(sanitizeSearchQuery('Jane Doe')).toBe('Jane Doe');
	});

	test('should strip PostgREST control characters (commas and parentheses)', () => {
		expect(sanitizeSearchQuery('alice,id.neq.0')).toBe('aliceid.neq.0');
		expect(sanitizeSearchQuery('bob(admin)')).toBe('bobadmin');
		expect(sanitizeSearchQuery('(test,foo,bar)')).toBe('testfoobar');
	});

	test('should escape SQL ILIKE wildcards and backslashes', () => {
		expect(sanitizeSearchQuery('100%')).toBe('100\\%');
		expect(sanitizeSearchQuery('user_name')).toBe('user\\_name');
		expect(sanitizeSearchQuery('path\\to')).toBe('path\\\\to');
	});

	test('should return empty string if input contains only PostgREST control characters or spaces', () => {
		expect(sanitizeSearchQuery('   ')).toBe('');
		expect(sanitizeSearchQuery(',,,')).toBe('');
		expect(sanitizeSearchQuery('(()),,')).toBe('');
	});
});
