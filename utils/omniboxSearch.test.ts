import { describe, expect, it } from 'vitest';
import { buildOmniboxSuggestions, escapeOmniboxXml, resolveOmniboxUrl } from './omniboxSearch';

describe('omniboxSearch', () => {
  it('escapes XML special characters for omnibox descriptions', () => {
    expect(escapeOmniboxXml(`A & B <tag> "quote" 'single'`)).toBe(
      'A &amp; B &lt;tag&gt; &quot;quote&quot; &apos;single&apos;',
    );
  });

  it('prioritizes notes over eliminated and visited listings without duplicates', () => {
    const suggestions = buildOmniboxSuggestions('golf', {
      listingNotes: {
        '101': {
          adId: '101',
          title: 'VW Golf 1.6 TDI',
          note: 'Tramer temiz',
          url: 'https://www.sahibinden.com/ilan/101',
          updatedAt: 100,
        },
      },
      eliminatedListings: {
        '102': {
          adId: '102',
          title: 'Golf 2015 Hasarlı',
          reason: 'Ağır hasarlı',
          updatedAt: 200,
        },
      },
      viewedListings: {
        '101': { id: '101', title: 'VW Golf 1.6 TDI', lastVisitedAt: 300 },
        '103': { id: '103', title: 'Golf 7.5 Highline', lastVisitedAt: 250 },
      },
    });

    expect(suggestions).toHaveLength(3);
    expect(suggestions[0].content).toBe('https://www.sahibinden.com/ilan/101');
    expect(suggestions[0].description).toContain('[Not]');
    expect(suggestions[1].description).toContain('[Elendi]');
    expect(suggestions[2].description).toContain('[Bakıldı]');
  });

  it('resolves direct listing IDs, sahibinden URLs, and keyword queries', () => {
    expect(resolveOmniboxUrl('https://www.sahibinden.com/ilan/123456')).toBe(
      'https://www.sahibinden.com/ilan/123456',
    );
    expect(resolveOmniboxUrl('1234567890')).toBe('https://www.sahibinden.com/ilan/1234567890');
    expect(resolveOmniboxUrl('sahibinden civic')).toBe(
      'https://www.sahibinden.com/kelime-ile-arama?query_text=sahibinden%20civic',
    );
    expect(resolveOmniboxUrl('')).toBe('https://www.sahibinden.com/');
  });
});
