import { describe, expect, it } from 'vitest';
import { DESIGN_TOKENS } from '@rds/standards/tokens';
import { BUSINESS_UNIT_SLUGS } from '@rds/shared';

describe('Phase 03 web workspace smoke tests', () => {
  it('resolves workspace design tokens and shared business unit slugs', () => {
    expect(DESIGN_TOKENS.rds.charcoal).toBe('#17191D');
    expect(DESIGN_TOKENS.rds.steelBlue).toBe('#253B55');
    expect(DESIGN_TOKENS.avelora.cream).toBe('#F7F3EC');
    expect(BUSINESS_UNIT_SLUGS.AVELORA).toBe('avelora');
  });
});
