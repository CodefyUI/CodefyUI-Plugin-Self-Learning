import { describe, expect, it } from 'vitest';
import { annotate } from './glossary';
import partitionJson from '../../fixtures/mnist-cnn.partition.json';
import type { GlossaryTerm } from '../lesson/types';
import type { LessonPlanDraft } from '../lesson/types';

const DRAFT = partitionJson as unknown as LessonPlanDraft;

/** The two fields the annotator reads; the rest is there for the glossary list. */
function term(zh: string, en: string): GlossaryTerm {
  return { zh, en, gloss: `${zh}的一句話說明。`, firstUsedIn: 'step-01' };
}

describe('annotate', () => {
  it('annotates a term on its first use and leaves every later use plain', () => {
    const seen = new Set<string>();

    const out = annotate(
      '卷積負責找出圖上的局部花樣，接著再做一次卷積。',
      [term('卷積', 'convolution')],
      seen,
    );

    expect(out).toBe('卷積（convolution）負責找出圖上的局部花樣，接著再做一次卷積。');
  });

  it('mutates seen, so a term introduced in one step stays plain in the next', () => {
    const terms = [term('批次', 'batch')];
    const seen = new Set<string>();

    const step2 = annotate('DataLoader 把資料切成一小批一小批的批次。', terms, seen);
    const step5 = annotate('每個批次都會更新一次模型。', terms, seen);

    expect(seen.has('批次')).toBe(true);
    expect(step2).toContain('批次（batch）');
    expect(step5).toBe('每個批次都會更新一次模型。');
  });

  it('never annotates inside a fenced code block', () => {
    const seen = new Set<string>();
    const text = [
      '先看程式怎麼寫：',
      '',
      '```python',
      'loader = DataLoader(dataset, batch_size=64)  # 一個批次 64 張',
      '```',
      '',
      '一次送進去算的那一小群樣本就是批次。',
    ].join('\n');

    const out = annotate(text, [term('批次', 'batch')], seen);

    expect(out).toContain('# 一個批次 64 張');
    expect(out).toContain('那一小群樣本就是批次（batch）。');
  });

  it('never annotates inside an inline code span', () => {
    const seen = new Set<string>();

    const out = annotate(
      '節點面板裡這一格叫做 `池化`，池化會把圖縮小、讓視野變大。',
      [term('池化', 'pooling')],
      seen,
    );

    expect(out).toBe('節點面板裡這一格叫做 `池化`，池化（pooling）會把圖縮小、讓視野變大。');
  });

  it('prefers the longer term where one term is a prefix of another', () => {
    const seen = new Set<string>();

    const out = annotate(
      '卷積層負責找出圖上的局部花樣，而卷積本身只是一種運算。',
      [term('卷積', 'convolution'), term('卷積層', 'convolutional layer')],
      seen,
    );

    // 卷積（convolution）層 would be wrong twice over: it splits a word, and it
    // tells the student the English for the layer is "convolution".
    expect(out).toBe(
      '卷積層（convolutional layer）負責找出圖上的局部花樣，而卷積（convolution）本身只是一種運算。',
    );
  });

  it('leaves a term the author already annotated exactly as written', () => {
    const seen = new Set<string>();
    // Verbatim from the fixture: the author annotated all three terms inline,
    // and one of them (最大池化) carries a qualifier the glossary does not.
    const line = DRAFT.steps[2]!.body.split('\n')[0]!;
    const terms = [term('層', 'layer'), term('卷積', 'convolution'), term('池化', 'pooling')];

    const out = annotate(line, terms, seen);

    expect(out).toBe(line);
    expect([...seen].sort()).toEqual(['卷積', '層', '池化'].sort());
  });

  it('leaves a term the author annotated the other way round alone as well', () => {
    const seen = new Set<string>();
    // The whole of the fixture's step 4, which writes every one of its terms as
    // Loss（損失函數，loss function）: the English leads and the Chinese sits
    // inside the aside. It is still an annotation, and annotating it again
    // produces 損失函數（loss function），loss function）.
    const body = DRAFT.steps[3]!.body;
    const terms = DRAFT.steps[3]!.terms.map((t) => term(t.zh, t.en));

    const out = annotate(body, terms, seen);

    expect(out).toBe(body);
    expect([...seen].sort()).toEqual(['損失函數', '最佳化器', '學習率'].sort());
  });
});
