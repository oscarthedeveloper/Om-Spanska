'use client';

import { useState, useMemo, useCallback } from 'react';
import Link from 'next/link';
import {
  KONSTRUKTION_ITEMS,
  KONSTRUKTION_CATEGORIES,
  KONSTRUKTION_CATEGORY_DEFINITIONS,
  KONSTRUKTION_RULE_LABELS,
  type KonstruktionItem,
  type KonstruktionTarget,
  type KonstruktionCategoryKey,
  type KonstruktionRule,
} from '@/data/konstruktion-drill';
import { gradeSpanishAnswer, type GradingResult } from '@/lib/answering-policy';
import styles from './page.module.css';

interface TargetFeedback {
  formResult: GradingResult;
  ruleCorrect: boolean | null;
  isTargetCorrect: boolean;
  target: KonstruktionTarget;
}

interface ExerciseFeedback {
  targetResults: Record<string, TargetFeedback>;
  isFullyCorrect: boolean;
}

const RULE_CHOICES_BY_CATEGORY: Record<KonstruktionCategoryKey, KonstruktionRule[]> = {
  'ser-estar': ['identitet-egenskap', 'tillstand-plats'],
  'por-para': ['orsak-medel', 'mal-mottagare'],
  'personligt-a': ['personligt-a', 'sakobjekt'],
  verbrektion: ['fast-verbrektion'],
  forandringsverb: [
    'forandring-tillstand',
    'forandring-resultat',
    'forandring-karaktar',
    'forandring-process',
  ],
  'framtid-konjunktiv': ['framtid-konjunktiv', 'vana-indikativ'],
};

export default function KonstruktionsdrillenPage() {
  const [selectedCategory, setSelectedCategory] = useState<'alla' | KonstruktionCategoryKey>('alla');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isShuffled, setIsShuffled] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [userRules, setUserRules] = useState<Record<string, KonstruktionRule | null>>({});
  const [feedback, setFeedback] = useState<ExerciseFeedback | null>(null);
  const [score, setScore] = useState(0);
  const [scoredItemIds, setScoredItemIds] = useState<Set<string>>(new Set());

  const filteredItems = useMemo(() => {
    let items =
      selectedCategory === 'alla'
        ? [...KONSTRUKTION_ITEMS]
        : KONSTRUKTION_ITEMS.filter(item => item.category === selectedCategory);

    if (isShuffled) {
      const copy = [...items];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }
    return items;
  }, [selectedCategory, isShuffled]);

  const current: KonstruktionItem | undefined = filteredItems[currentIndex] || filteredItems[0];

  const handleCategoryChange = useCallback((catKey: 'alla' | KonstruktionCategoryKey) => {
    setSelectedCategory(catKey);
    setCurrentIndex(0);
    setUserAnswers({});
    setUserRules({});
    setFeedback(null);
  }, []);

  const handleToggleShuffle = useCallback(() => {
    setIsShuffled(prev => !prev);
    setCurrentIndex(0);
    setUserAnswers({});
    setUserRules({});
    setFeedback(null);
  }, []);

  const handleAnswerChange = useCallback((targetId: string, value: string) => {
    setUserAnswers(prev => ({ ...prev, [targetId]: value }));
  }, []);

  const handleRuleChange = useCallback((targetId: string, ruleVal: KonstruktionRule | null) => {
    setUserRules(prev => ({ ...prev, [targetId]: ruleVal }));
  }, []);

  const canCheck = useMemo(() => {
    if (!current || feedback !== null) return false;
    for (const target of current.targets) {
      const ans = userAnswers[target.id]?.trim();
      if (!ans) return false;
      if (target.requireRuleIdentification && !userRules[target.id]) {
        return false;
      }
    }
    return true;
  }, [current, userAnswers, userRules, feedback]);

  const handleCheck = useCallback(() => {
    if (!current || !canCheck) return;

    const targetResults: Record<string, TargetFeedback> = {};
    let allCorrect = true;

    for (const target of current.targets) {
      const userAns = userAnswers[target.id] || '';
      const chosenRule = userRules[target.id] || null;

      const formResult = gradeSpanishAnswer(userAns, target.answer, {
        acceptableAlternatives: target.acceptedAlternatives,
      });

      let ruleCorrect: boolean | null = null;
      if (chosenRule !== null) {
        ruleCorrect = chosenRule === target.rule;
      }

      let isTargetCorrect = formResult.isCorrect;
      if (target.requireRuleIdentification) {
        isTargetCorrect = isTargetCorrect && ruleCorrect === true;
      }

      if (!isTargetCorrect) {
        allCorrect = false;
      }

      targetResults[target.id] = {
        formResult,
        ruleCorrect,
        isTargetCorrect,
        target,
      };
    }

    if (allCorrect && !scoredItemIds.has(current.id)) {
      setScore(s => s + 1);
      setScoredItemIds(prev => new Set(prev).add(current.id));
    }

    setFeedback({
      targetResults,
      isFullyCorrect: allCorrect,
    });
  }, [current, canCheck, userAnswers, userRules, scoredItemIds]);

  const handleNext = useCallback(() => {
    if (currentIndex < filteredItems.length - 1) {
      setCurrentIndex(i => i + 1);
    } else {
      setCurrentIndex(0);
    }
    setUserAnswers({});
    setUserRules({});
    setFeedback(null);
  }, [currentIndex, filteredItems.length]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(i => i - 1);
      setUserAnswers({});
      setUserRules({});
      setFeedback(null);
    }
  }, [currentIndex]);

  const handleRetry = useCallback(() => {
    setFeedback(null);
  }, []);

  if (!current) return null;

  const renderSentencePrompt = (prompt: string, targets: KonstruktionTarget[]) => {
    const parts = prompt.split(/(\{\{\d+\}\})/g);
    return (
      <div className={styles.promptSentence} lang="es">
        {parts.map((part, i) => {
          const match = part.match(/^\{\{(\d+)\}\}$/);
          if (match) {
            const targetId = match[1];
            const target = targets.find(t => t.id === targetId);
            const val = userAnswers[targetId];
            const targetFb = feedback?.targetResults?.[targetId];
            const statusClass = targetFb
              ? targetFb.isTargetCorrect
                ? styles.gapCorrect
                : styles.gapWrong
              : styles.gapPending;
            return (
              <span key={i} className={`${styles.inlineGap} ${statusClass}`}>
                <span className={styles.gapBadge}>[{targetId}]</span>
                <span className={styles.gapText}>
                  {feedback && !targetFb?.isTargetCorrect ? (
                    <span>
                      <del style={{ marginRight: 6, opacity: 0.6 }}>{val || '___'}</del>
                      <ins style={{ textDecoration: 'none', fontWeight: 700 }}>
                        {target?.answer}
                      </ins>
                    </span>
                  ) : (
                    val || '______'
                  )}
                </span>
              </span>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </div>
    );
  };

  const currentCategoryMeta = KONSTRUKTION_CATEGORY_DEFINITIONS[current.category];
  const ruleChoices = RULE_CHOICES_BY_CATEGORY[current.category];

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <div className={styles.running}>
          <Link href="/ovningar">← OM SPANSKA / VERKSTADEN</Link>
          <span>VAL & REKTION / ÖVNING 04</span>
        </div>
        <h1 className={styles.title}>Konstruktionsdrillen.</h1>
        <p className={styles.lead}>
          Träna sambandet mellan <strong>betydelse</strong>,{' '}
          <strong>grammatisk funktion</strong> och spanskans viktigaste val:{' '}
          <em>ser/estar</em>, <em>por/para</em>, <em>personligt a</em> och{' '}
          <em>verbrektion</em>.
        </p>
      </header>

      <section className={styles.categorySection} aria-label="Kategorier">
        <p className={styles.categoryLabel}>Välj konstruktion att öva:</p>
        <div className={styles.categoryList}>
          <button
            type="button"
            className={`${styles.categoryBtn} ${
              selectedCategory === 'alla' ? styles.categoryBtnActive : ''
            }`}
            onClick={() => handleCategoryChange('alla')}
          >
            Alla konstruktioner
            <span className={styles.categoryBadge}>{KONSTRUKTION_ITEMS.length}</span>
          </button>
          {KONSTRUKTION_CATEGORIES.map(cat => (
            <button
              key={cat.key}
              type="button"
              className={`${styles.categoryBtn} ${
                selectedCategory === cat.key ? styles.categoryBtnActive : ''
              }`}
              onClick={() => handleCategoryChange(cat.key)}
            >
              {cat.label}
              <span className={styles.categoryBadge}>{cat.count}</span>
            </button>
          ))}
        </div>
        {selectedCategory !== 'alla' && (
          <p className={styles.categoryDesc}>
            {KONSTRUKTION_CATEGORY_DEFINITIONS[selectedCategory].description}
          </p>
        )}
      </section>

      <section className={styles.exerciseCard}>
        <div className={styles.cardTop}>
          <div className={styles.cardTopLeft}>
            <span className={styles.exerciseId}>{current.id}</span>
            <span className={styles.levelTag}>Nivå {current.level}</span>
            <span className={styles.categoryTag}>{currentCategoryMeta?.label}</span>
          </div>
          <div className={styles.cardTopRight}>
            <button
              type="button"
              className={`${styles.shuffleBtn} ${
                isShuffled ? styles.shuffleBtnActive : ''
              }`}
              onClick={handleToggleShuffle}
            >
              {isShuffled ? 'Slumpad ordning' : 'Sekventiell ordning'}
            </button>
            <span>
              Uppgift {currentIndex + 1} av {filteredItems.length}
            </span>
            <span className={styles.scoreBadge}>Poäng: {score}</span>
          </div>
        </div>

        {current.context && (
          <div className={styles.contextBox}>
            <strong>Sammanhang:</strong> {current.context}
          </div>
        )}

        <div className={styles.promptContainer}>
          {renderSentencePrompt(current.prompt, current.targets)}
        </div>

        <div className={styles.targetsContainer}>
          {current.targets.map(target => {
            const targetFb = feedback?.targetResults?.[target.id];
            return (
              <div key={target.id} className={styles.targetCard}>
                <div className={styles.targetHeader}>
                  <span className={styles.targetIdBadge}>Lucka [{target.id}]</span>
                  <span className={styles.targetCue}>
                    Ledtråd: <strong>{target.cue}</strong>
                  </span>
                  {target.requireRuleIdentification && (
                    <span className={styles.requiredCaseBadge}>
                      Obligatorisk funktionsanalys
                    </span>
                  )}
                </div>

                <div className={styles.targetField}>
                  <label className={styles.fieldLabel}>
                    Välj eller skriv form för [{target.id}]:
                  </label>
                  {target.options && target.options.length > 0 ? (
                    <div className={styles.optionsGrid}>
                      {target.options.map(opt => (
                        <button
                          key={opt}
                          type="button"
                          className={`${styles.optButton} ${
                            userAnswers[target.id] === opt ? styles.optSelected : ''
                          }`}
                          onClick={() => handleAnswerChange(target.id, opt)}
                          disabled={feedback !== null}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <input
                      type="text"
                      className={styles.textInput}
                      value={userAnswers[target.id] || ''}
                      onChange={e => handleAnswerChange(target.id, e.target.value)}
                      placeholder={`Skriv form för lucka [${target.id}]...`}
                      disabled={feedback !== null}
                      autoComplete="off"
                      spellCheck={false}
                    />
                  )}
                </div>

                {ruleChoices.length > 1 && (
                  <div className={styles.caseSection}>
                    <label className={styles.fieldLabel}>
                      Grammatisk motivering för lucka [{target.id}]:
                      {target.requireRuleIdentification ? (
                        <span className={styles.requiredAsterisk}> *</span>
                      ) : (
                        <span className={styles.optionalNote}> (valfri analys)</span>
                      )}
                    </label>
                    <div className={styles.casePills}>
                      {ruleChoices.map(r => (
                        <button
                          key={r}
                          type="button"
                          className={`${styles.casePill} ${
                            userRules[target.id] === r ? styles.casePillSelected : ''
                          }`}
                          onClick={() =>
                            handleRuleChange(
                              target.id,
                              userRules[target.id] === r ? null : r
                            )
                          }
                          disabled={feedback !== null}
                        >
                          {KONSTRUKTION_RULE_LABELS[r]}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {targetFb && (
                  <div className={styles.gapFeedback}>
                    {targetFb.isTargetCorrect ? (
                      <p className={styles.correctMsg}>
                        ✓ <strong>Rätt!</strong> Målform:{' '}
                        <strong>{target.answer}</strong> — {target.function} (styrd
                        av: {target.governor})
                      </p>
                    ) : (
                      <div className={styles.wrongMsg}>
                        <p>
                          × <strong>Analys för lucka [{target.id}]:</strong>
                        </p>
                        <ul>
                          <li>
                            Rätt form: <strong>{target.answer}</strong>
                          </li>
                          <li>
                            Grammatisk roll:{' '}
                            <strong>{KONSTRUKTION_RULE_LABELS[target.rule]}</strong>
                          </li>
                          <li>
                            Förklaring: <em>{target.function}</em> (regent:{' '}
                            <em>{target.governor}</em>)
                          </li>
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {feedback && (
          <div
            className={`${styles.overallFeedback} ${
              feedback.isFullyCorrect
                ? styles.feedbackSuccess
                : styles.feedbackPartial
            }`}
          >
            <div className={styles.feedbackHeader}>
              <h4>{feedback.isFullyCorrect ? '✓ Helt rätt!' : 'Analys & facit'}</h4>
              <p className={styles.completedSentence} lang="es">
                Fullständig mening:{' '}
                <strong>&rdquo;{current.completedSentence}&rdquo;</strong>
              </p>
            </div>
            {current.editorialNote && (
              <p className={styles.editorialNote}>{current.editorialNote}</p>
            )}
            <div className={styles.sourceInfo}>
              <Link href={current.source.href}>
                Läs mer i {current.source.lesson} · {current.source.section} ↗
              </Link>
            </div>
          </div>
        )}

        <div className={styles.controlsRow}>
          <div className={styles.navControls}>
            <button
              type="button"
              className={`${styles.actionBtn} ${styles.secondaryBtn}`}
              onClick={handlePrev}
              disabled={currentIndex === 0}
            >
              ← Föregående
            </button>
            {feedback !== null && !feedback.isFullyCorrect && (
              <button
                type="button"
                className={`${styles.actionBtn} ${styles.secondaryBtn}`}
                onClick={handleRetry}
              >
                Försök igen
              </button>
            )}
          </div>

          {feedback === null ? (
            <button
              type="button"
              className={`${styles.actionBtn} ${styles.primaryBtn}`}
              onClick={handleCheck}
              disabled={!canCheck}
            >
              Kontrollera svar ↗
            </button>
          ) : (
            <button
              type="button"
              className={`${styles.actionBtn} ${styles.primaryBtn}`}
              onClick={handleNext}
            >
              {currentIndex < filteredItems.length - 1
                ? 'Nästa uppgift →'
                : 'Börja om från början ↻'}
            </button>
          )}
        </div>
      </section>

      <footer className={styles.folio}>
        <Link href="/mer/ser-och-estar">← Till Ser och estar (E01)</Link>
        <Link href="/verbdrillen">Till Verbdrillen ↗</Link>
      </footer>
    </main>
  );
}
