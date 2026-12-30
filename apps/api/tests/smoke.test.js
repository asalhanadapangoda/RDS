import { describe, expect, it } from 'vitest';
import { CANONICAL_PROJECT_CATEGORIES, hasPermission, slugify } from '@rds/shared';

describe('Phase 03 workspace smoke tests', () => {
  it('loads @rds/shared constants and utilities cleanly', () => {
    expect(CANONICAL_PROJECT_CATEGORIES).toHaveLength(8);
    expect(slugify('RDS Building Constructors (Pvt) Ltd')).toBe(
      'rds-building-constructors-pvt-ltd'
    );
    expect(hasPermission('super_admin', 'users:write')).toBe(true);
    expect(hasPermission('enquiry_manager', 'projects:write')).toBe(false);
  });
});
