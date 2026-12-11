import { describe, expect, it } from 'vitest';
import { documentText } from '../src/capture/documentStore.js';

const pages = [{ number: 1, text: 'Eins' }, { number: 2, text: 'Zwei' }];

describe('documentText (Übernahme in Stufe 2 und 3)', () => {
    it('ohne Seitenmarker nur die Seitentexte', () => {
        expect(documentText({ fileName: 'a.pdf', pages, pageStart: null, pageMarkers: false })).toBe('Eins\n\nZwei');
    });

    it('mit Seitenmarkern, wenn sie in Stufe 1 angewählt sind', () => {
        expect(documentText({ fileName: 'a.pdf', pages, pageStart: null, pageMarkers: true }))
            .toBe('--- Seite 1 ---\n\nEins\n\n--- Seite 2 ---\n\nZwei');
    });
});
