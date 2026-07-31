export interface MatchResult {
  score: number;
  matchedIndices: number[];
}

export function fuzzyMatch(pattern: string, text: string): MatchResult | null {
  if (!pattern) return { score: 1, matchedIndices: [] };

  const cleanPattern = pattern.toLowerCase().trim();
  const cleanText = text.toLowerCase();

  // 1. Exact match
  if (cleanText === cleanPattern) {
    return {
      score: 100,
      matchedIndices: Array.from({ length: text.length }, (_, i) => i),
    };
  }

  // 2. Starts with / includes substring match
  const substringIndex = cleanText.indexOf(cleanPattern);
  if (substringIndex !== -1) {
    const matchedIndices = Array.from(
      { length: cleanPattern.length },
      (_, i) => substringIndex + i
    );
    const score = 80 - substringIndex * 2;
    return { score, matchedIndices };
  }

  // 3. CamelCase or abbreviation match (e.g. "CF" matching "Create File")
  const words = text.split(/[\s_\-.]+/);
  const initials = words.map((w) => w[0]?.toLowerCase() || '').join('');
  if (initials === cleanPattern) {
    let currIdx = 0;
    const matchedIndices: number[] = [];
    words.forEach((w) => {
      const idx = text.toLowerCase().indexOf(w.toLowerCase(), currIdx);
      if (idx !== -1) {
        matchedIndices.push(idx);
        currIdx = idx + w.length;
      }
    });
    return { score: 75, matchedIndices };
  }

  // 4. Sequential fuzzy character match
  let patternIdx = 0;
  let score = 0;
  const matchedIndices: number[] = [];
  let prevMatchIdx = -1;

  for (let i = 0; i < text.length; i++) {
    if (patternIdx < cleanPattern.length && cleanText[i] === cleanPattern[patternIdx]) {
      matchedIndices.push(i);

      // Consecutive bonus
      if (prevMatchIdx !== -1 && i === prevMatchIdx + 1) {
        score += 10;
      } else {
        score += 5;
      }

      // Word start bonus
      if (i === 0 || /[\s_\-.]/.test(text[i - 1])) {
        score += 8;
      }

      // Uppercase / CamelCase bonus
      if (text[i] !== text[i].toLowerCase()) {
        score += 6;
      }

      prevMatchIdx = i;
      patternIdx++;
    }
  }

  if (patternIdx === cleanPattern.length) {
    return { score, matchedIndices };
  }

  return null;
}
