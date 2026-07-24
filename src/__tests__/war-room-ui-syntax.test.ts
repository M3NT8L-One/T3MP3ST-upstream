import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import { describe, expect, it } from 'vitest';

const warRoomHtml = readFileSync(new URL('../../docs/index.html', import.meta.url), 'utf8');

function inlineScripts(html: string): string[] {
  return [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map((match) => match[1]);
}

describe('War Room UI', () => {
  it('ships parseable inline JavaScript', () => {
    const scripts = inlineScripts(warRoomHtml);

    expect(scripts.length).toBeGreaterThan(0);
    scripts.forEach((source, index) => {
      expect(() => new Script(source, { filename: `docs/index.html:inline-${index}` })).not.toThrow();
    });
  });
});
