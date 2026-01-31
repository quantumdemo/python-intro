import { describe, it, expect } from 'vitest';
import { validators } from './validation';

describe('Validation Logic', () => {
  it('validates print school exercise', () => {
    const result = validators.print_school('print("Greenwood High")', 'Greenwood High\n');
    expect(result.success).toBe(true);
  });

  it('fails empty print school exercise', () => {
    const result = validators.print_school('print("")', '');
    expect(result.success).toBe(false);
  });

  it('validates for loop exercise', () => {
    const output = Array.from({length: 10}, (_, i) => i + 1).join('\n');
    const result = validators.for_loop_10('for i in range(1, 11): print(i)', output);
    expect(result.success).toBe(true);
  });

  it('validates while loop exercise', () => {
    const output = "Running\nRunning\nRunning\nRunning\n";
    const result = validators.while_loop_4('while count < 4: print("Running")', output);
    expect(result.success).toBe(true);
  });
});
