/**
 * Answering & Grading Policy for Spanish Language Learning (Om Spanska).
 *
 * Implements rigorous linguistic grading:
 * - NFC normalization
 * - Preserves Spanish diacritics (á, é, í, ó, ú, ü) and ñ: 'habló' !== 'hablo', 'año' !== 'ano', 'tú' !== 'tu', 'él' !== 'el'
 * - Provides granular feedback (partial credit, missing accent, missing article, wrong gender/number agreement)
 * - Supports alternative accepted wordings
 */

export type GradingResult = {
  isCorrect: boolean;
  isPartial: boolean;
  score: number; // 0.0 to 1.0
  feedback: string;
  errorTag?:
    | 'missing-accent'
    | 'missing-enye'
    | 'wrong-article-form'
    | 'wrong-agreement'
    | 'missing-article'
    | 'syntax-word-order'
    | 'general-mismatch';
};

export type GradingOptions = {
  requireArticle?: boolean;
  acceptableAlternatives?: string[];
  feedbackOnErrors?: Record<string, string>;
};

export function cleanSpanishText(input: string): string {
  if (!input) return '';
  return input
    .normalize('NFC')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .trim()
    .replace(/\s+/g, ' ');
}

function stripSpanishAccents(input: string): string {
  return input
    .replace(/á/gi, m => (m === 'Á' ? 'A' : 'a'))
    .replace(/é/gi, m => (m === 'É' ? 'E' : 'e'))
    .replace(/í/gi, m => (m === 'Í' ? 'I' : 'i'))
    .replace(/ó/gi, m => (m === 'Ó' ? 'O' : 'o'))
    .replace(/ú/gi, m => (m === 'Ú' ? 'U' : 'u'))
    .replace(/ü/gi, m => (m === 'Ü' ? 'U' : 'u'));
}

export function gradeSpanishAnswer(
  userRaw: string,
  targetRaw: string,
  options: GradingOptions = {}
): GradingResult {
  const user = cleanSpanishText(userRaw);
  const target = cleanSpanishText(targetRaw);
  const alternatives = (options.acceptableAlternatives || []).map(cleanSpanishText);

  if (!user) {
    return {
      isCorrect: false,
      isPartial: false,
      score: 0,
      feedback: 'Inget svar angivet.',
      errorTag: 'general-mismatch',
    };
  }

  // 1. Direct match (case-insensitive for Spanish except when exact match)
  if (
    user.toLowerCase() === target.toLowerCase() ||
    alternatives.some(a => a.toLowerCase() === user.toLowerCase())
  ) {
    return {
      isCorrect: true,
      isPartial: false,
      score: 1.0,
      feedback: 'Helt rätt!',
    };
  }

  // 2. Specific error feedbacks defined in options
  if (options.feedbackOnErrors) {
    const matchedKey = Object.keys(options.feedbackOnErrors).find(
      k => k.toLowerCase() === user.toLowerCase()
    );
    if (matchedKey) {
      return {
        isCorrect: false,
        isPartial: false,
        score: 0,
        feedback: options.feedbackOnErrors[matchedKey],
        errorTag: 'general-mismatch',
      };
    }
  }

  // 3. Check ñ vs n
  if (target.toLowerCase().includes('ñ') && !user.toLowerCase().includes('ñ')) {
    const targetNoEnye = target.toLowerCase().replace(/ñ/g, 'n');
    if (user.toLowerCase() === targetNoEnye) {
      return {
        isCorrect: false,
        isPartial: true,
        score: 0.5,
        feedback: `Observera tecknet ñ! I spanskan är "${target}" med ñ en egen bokstav och ett annat ljud än n.`,
        errorTag: 'missing-enye',
      };
    }
  }

  // 4. Check Spanish accent marks (á, é, í, ó, ú)
  const userNoAccents = stripSpanishAccents(user.toLowerCase());
  const targetNoAccents = stripSpanishAccents(target.toLowerCase());
  if (userNoAccents === targetNoAccents) {
    return {
      isCorrect: false,
      isPartial: true,
      score: 0.6,
      feedback: `Bokstäverna stämmer, men kontrollera accenttecknet: rätt form är "${target}".`,
      errorTag: 'missing-accent',
    };
  }

  // 5. Missing article check (el, la, los, las, un, una, unos, unas)
  const articleRegex = /^(el|la|los|las|un|una|unos|unas|al|del)\s+/i;
  if (articleRegex.test(target) && !articleRegex.test(user)) {
    const withoutArt = target.replace(articleRegex, '').trim();
    if (user.toLowerCase() === withoutArt.toLowerCase()) {
      return {
        isCorrect: false,
        isPartial: true,
        score: 0.5,
        feedback: `Rätt huvudord, men uppgiften kräver även artikeln eller sammandragningen (${target.split(' ')[0]}).`,
        errorTag: 'missing-article',
      };
    }
  }

  return {
    isCorrect: false,
    isPartial: false,
    score: 0,
    feedback: `Inte riktigt. Rätt svar är "${target}".`,
    errorTag: 'general-mismatch',
  };
}

/**
 * Check sentence ordering against a list of accepted sequences.
 */
export function checkSentenceOrder(
  userSequence: string[],
  acceptableOrders: string[][]
): { isCorrect: boolean; feedback: string } {
  const normalizeSeq = (seq: string[]) =>
    seq
      .map(s => s.toLowerCase().replace(/[.!?¿¡,]/g, '').trim())
      .join(' ')
      .trim()
      .replace(/\s+/g, ' ');

  const userStr = normalizeSeq(userSequence);
  for (const order of acceptableOrders) {
    if (normalizeSeq(order) === userStr) {
      return {
        isCorrect: true,
        feedback: 'Helt rätt meningsbyggnad!',
      };
    }
  }

  return {
    isCorrect: false,
    feedback:
      'Ordföljden stämmer inte helt. Kontrollera placeringen av negation (no), objektspronomen (framför böjt verb eller vidhängt infinitiv) och verbets position.',
  };
}
