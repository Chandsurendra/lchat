import { describe, test, expect } from 'bun:test';
import { sanitizeSearchQuery } from './profiles.service';

describe('sanitizeSearchQuery', () => {
	test('should return trimmed search query when safe', () => {
		expect(sanitizeSearchQuery('  john_doe  ')).toBe('john\\_doe');
		expect(sanitizeSearchQuery('alice')).toBe('alice');
	});

	test('should strip PostgREST filter injection control characters (commas, parentheses)', () => {
		expect(sanitizeSearchQuery('foo,status.eq.admin')).toBe('foostatus.eq.admin');
		expect(sanitizeSearchQuery('alice(admin)')).toBe('aliceadmin');
		expect(sanitizeSearchQuery('test,id.neq.0,role.eq.superuser')).toBe(
			'testid.neq.0role.eq.superuser'
		);
	});

	test('should escape SQL ILIKE wildcards (%, _, \\)', () => {
		expect(sanitizeSearchQuery('%admin%')).toBe('\\%admin\\%');
		expect(sanitizeSearchQuery('user_name')).toBe('user\\_name');
		expect(sanitizeSearchQuery('c:\\path')).toBe('c:\\\\path');
	});

	test('should return empty string when query consists only of whitespace or stripped characters', () => {
		expect(sanitizeSearchQuery('   ')).toBe('');
		expect(sanitizeSearchQuery(',,,()')).toBe('');
	});
});
