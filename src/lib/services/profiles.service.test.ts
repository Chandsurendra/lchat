import { describe, test, expect } from 'bun:test';
import { sanitizeSearchQuery } from './profiles.service';

describe('sanitizeSearchQuery', () => {
	test('should return trimmed search query for normal inputs', () => {
		expect(sanitizeSearchQuery('  alice  ')).toBe('alice');
		expect(sanitizeSearchQuery('john_doe')).toBe('john\\_doe');
	});

	test('should strip PostgREST control characters (commas and parentheses)', () => {
		expect(sanitizeSearchQuery('admin,status.eq.active')).toBe('adminstatus.eq.active');
		expect(sanitizeSearchQuery('user(id,name)')).toBe('useridname');
	});

	test('should escape SQL ILIKE wildcards (%, _, \\)', () => {
		expect(sanitizeSearchQuery('100%')).toBe('100\\%');
		expect(sanitizeSearchQuery('user_name')).toBe('user\\_name');
		expect(sanitizeSearchQuery('path\\to')).toBe('path\\\\to');
	});

	test('should handle empty or whitespace-only strings', () => {
		expect(sanitizeSearchQuery('')).toBe('');
		expect(sanitizeSearchQuery('   ')).toBe('');
		expect(sanitizeSearchQuery(',,()')).toBe('');
	});
});
