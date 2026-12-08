import { describe, expect, it } from 'vitest';
import {
  resolveFirstVisitedAt,
  syncVisitedRecordsWithComments,
  type StoredViewedListings,
} from './tracker';
import type { ListingCommentItem } from './cqa';

describe('entrypoints/content/tracker question date sync', () => {
  it('picks the earlier timestamp between firstVisitedAt and commentCreatedAt', () => {
    expect(resolveFirstVisitedAt(2000, 1000)).toBe(1000);
    expect(resolveFirstVisitedAt(1000, 2000)).toBe(1000);
    expect(resolveFirstVisitedAt(undefined, 1500)).toBe(1500);
    expect(resolveFirstVisitedAt(1500, undefined)).toBe(1500);
    expect(resolveFirstVisitedAt(1500, 0)).toBe(1500);
  });

  it('updates firstVisitedAt when comment createdAt is older than firstVisitedAt', () => {
    const records: StoredViewedListings = {
      '123': {
        id: '123',
        title: 'Test İlan',
        url: 'https://www.sahibinden.com/123',
        visitedAt: 5000,
        firstVisitedAt: 4000,
        lastVisitedAt: 5000,
        visitCount: 3,
      },
    };
    const comments: Record<string, ListingCommentItem> = {
      '123': {
        id: 'q_1',
        adId: '123',
        text: 'Son fiyat nedir?',
        createdAt: 2000,
      },
    };

    const result = syncVisitedRecordsWithComments(records, comments);
    expect(result.updated).toBe(true);
    expect(result.records['123']).toMatchObject({
      firstVisitedAt: 2000,
      lastVisitedAt: 5000,
      visitCount: 3,
    });
  });

  it('converts legacy numeric records when comment createdAt is older', () => {
    const records: StoredViewedListings = { '456': 5000 };
    const comments: Record<string, ListingCommentItem> = {
      '456': {
        id: 'q_2',
        adId: '456',
        text: 'Takas olur mu?',
        createdAt: 3000,
        title: 'Eski İlan',
        url: 'https://www.sahibinden.com/456',
      },
    };

    const result = syncVisitedRecordsWithComments(records, comments);
    expect(result.updated).toBe(true);
    expect(result.records['456']).toEqual({
      id: '456',
      title: 'Eski İlan',
      url: 'https://www.sahibinden.com/456',
      visitedAt: 5000,
      firstVisitedAt: 3000,
      lastVisitedAt: 5000,
      visitCount: 1,
    });
  });

  it('does not modify records when firstVisitedAt is already older or equal', () => {
    const records: StoredViewedListings = {
      '789': {
        id: '789',
        title: 'Güncel İlan',
        url: 'https://www.sahibinden.com/789',
        visitedAt: 5000,
        firstVisitedAt: 1000,
        lastVisitedAt: 5000,
        visitCount: 2,
      },
    };
    const comments: Record<string, ListingCommentItem> = {
      '789': {
        id: 'q_3',
        adId: '789',
        text: 'Duruyor mu?',
        createdAt: 3000,
      },
    };

    const result = syncVisitedRecordsWithComments(records, comments);
    expect(result.updated).toBe(false);
    expect(result.records).toBe(records);
  });
});
