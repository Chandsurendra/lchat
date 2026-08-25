import { describe, test, expect } from 'bun:test';
import { sanitizeSearchQuery } from './profiles.service';

describe('sanitizeSearchQuery', () => {
	test('should trim whitespace', () => {
		expect(sanitizeSearchQuery('  alice  ')).toBe('alice');
	});

	test('should return empty string for whitespace-only input', () => {
		expect(sanitizeSearchQuery('   ')).toBe('');
	});

	test('should strip PostgREST control characters (commas and parentheses)', () => {
		expect(sanitizeSearchQuery('alice,eq.admin')).toBe('aliceeq.admin');
		expect(sanitizeSearchQuery('bob(or)admin')).toBe('boboradmin');
	});

	test('should escape SQL ILIKE wildcards (%, _, \\)', () => {
		expect(sanitizeSearchQuery('100%_user')).toBe('100\\%\\_user');
		expect(sanitizeSearchQuery('user\\name')).toBe('user\\\\name');
	});

	test('should handle complex malicious injection strings safely', () => {
		expect(sanitizeSearchQuery('admin),role.eq.superuser,%_')).toBe('adminrole.eq.superuser\\%\\_');
	});
});
