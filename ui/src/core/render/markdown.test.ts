import { describe, expect, it } from 'vitest';
import { renderMarkdown } from './markdown';
import { englishLesson, fixtureLesson } from './lessonFixture';
import type { Lesson } from '../lesson/types';

describe('renderMarkdown', () => {
  it('opens with front matter a teacher can read before the lesson', () => {
    const md = renderMarkdown(fixtureLesson());

    const front = md.slice(0, md.indexOf('\n---', 4) + 4);
    expect(front.startsWith('---\n')).toBe(true);
    expect(front).toContain('title: "用 MNIST 訓練一個小型卷積網路"');
    expect(front).toContain('audience: "修過一學期 Python、第一次接觸深度學習的大學部學生"');
    expect(front).toContain('estimatedMinutes: 35');
    expect(front).toContain('  - "知道什麼是陣列與迴圈"');
    expect(front).toContain('  - "看得懂「訓練資料」與「測試資料」的差別"');
  });

  it('restates the problem and cross-links each goal to the steps that deliver it', () => {
    const lesson = fixtureLesson();

    const md = renderMarkdown(lesson);

    expect(md).toContain('# 用 MNIST 訓練一個小型卷積網路');
    expect(md).toContain('## 這堂課要解決的問題');
    // Verbatim: the restatement is one paragraph the author wrote carefully,
    // and it already carries its own English asides.
    expect(md).toContain(lesson.problemRestated);
    expect(md).toContain('## 學習目標');
    expect(md).toContain('- 說得出一個訓練流程由哪幾塊組成，以及它們的先後順序（步驟 1、2、5）');
    expect(md).toContain('- 會用損失曲線判斷模型到底有沒有在學（步驟 6）');
  });

  it('gives every step a numbered section, its summary, and its annotated body', () => {
    const lesson = fixtureLesson();

    const md = renderMarkdown(lesson);

    expect(md.match(/^## 步驟 \d+：.*$/gm)).toEqual([
      '## 步驟 1：先有資料：放上起點與資料集',
      '## 步驟 2：分批：加上 DataLoader',
      '## 步驟 3：模型：一個小型卷積網路',
      '## 步驟 4：目標與方法：損失函數與最佳化器',
      '## 步驟 5：接起來：訓練迴圈',
      '## 步驟 6：看見它在學：把損失畫出來',
    ]);
    expect(md).toContain('> 一次餵六萬張會爆記憶體，所以把資料切成小批。');
    // The body, annotated: 資料集 has not been introduced before step 2.
    expect(md).toContain('DataLoader 把資料集（dataset）切成一小批一小批（batch）送出去。');
    // ...and 卷積 was annotated by the author, so it is left exactly as written.
    expect(md).toContain('兩組「卷積（convolution）→ ReLU → 最大池化（max pooling）」');
    expect(md).toContain('卷積層負責找出圖上的局部花樣');
  });

  it('annotates a term once for the whole lesson, not once per step', () => {
    const lesson = fixtureLesson();
    const withEcho: Lesson = {
      ...lesson,
      steps: lesson.steps.map((step) =>
        step.id === 'step-05-training'
          ? { ...step, body: `${step.body}\n\n再提醒一次：資料集本身不會分批。` }
          : step,
      ),
    };

    const md = renderMarkdown(withEcho);

    expect(md.match(/資料集（dataset）/g)).toHaveLength(1);
    expect(md).toContain('再提醒一次：資料集本身不會分批。');
  });

  it('references each screenshot under images/ by default, with its alt text', () => {
    const md = renderMarkdown(fixtureLesson());

    expect(md).toContain(
      '![第 3 步完成後的畫布：畫布上多了一格 SequentialModel，還沒有接線。](images/step-03-model.png)',
    );
    expect(md.match(/^!\[/gm)).toHaveLength(6);
  });

  it('puts the screenshots wherever assetPath says, slash or no slash', () => {
    const md = renderMarkdown(fixtureLesson(), { assetPath: 'lesson-assets' });

    expect(md).toContain('](lesson-assets/step-01-data.png)');
    expect(md).not.toContain('](images/');
  });

  it('tells the reader what the canvas should look like after each step', () => {
    const md = renderMarkdown(fixtureLesson());

    expect(md).toContain('**畫布應該長這樣**：畫布上有兩格：Start 和 Dataset，中間一條觸發線。');
    expect(md.match(/\*\*畫布應該長這樣\*\*/g)).toHaveLength(6);
  });

  it('reports a milestone as both what was expected and what the run recorded', () => {
    const md = renderMarkdown(fixtureLesson());

    expect(md).toContain('**預期數值**');
    expect(md).toContain(
      '- train_loss ≤ 2（隨機猜十個類別的損失大約是 ln(10) ≈ 2.30；50 批之後應該明顯低於這個數字。）',
    );
    expect(md).toContain('**實際執行結果**：成功，花了 41.3 秒。train_loss = 0.4127、steps = 50');
    // Only the two milestones say anything about a run.
    expect(md.match(/\*\*預期數值\*\*/g)).toHaveLength(2);
  });

  it('says plainly when a step did not verify, instead of rendering it as if it worked', () => {
    const lesson = fixtureLesson();
    const broken: Lesson = {
      ...lesson,
      steps: lesson.steps.map((step) =>
        step.id !== 'step-05-training'
          ? step
          : {
              ...step,
              verification: {
                attemptedAt: '2026-08-21T09:02:00.000Z',
                applied: { ok: 4, failed: [] },
                validate: { valid: false, errors: ['TrainingLoop 的 optimizer 輸入沒有接'] },
                run: {
                  runId: 'run-5',
                  status: 'failed',
                  durationMs: 3200,
                  finalMetrics: {},
                  unmet: ['train_loss 應該低於 2，實際是 2.31'],
                },
                outcome: 'hard-fail',
              },
            },
      ),
    };

    const md = renderMarkdown(broken);

    expect(md).toContain('> **這一步沒有通過驗證**');
    expect(md).toContain('> - 圖檢查：TrainingLoop 的 optimizer 輸入沒有接');
    expect(md).toContain('> - 沒有達到的預期：train_loss 應該低於 2，實際是 2.31');
    // The other five steps verified, and say nothing about it.
    expect(md.match(/這一步沒有通過驗證/g)).toHaveLength(1);
  });

  it('states the error a may-fail step is supposed to produce, and what it produced', () => {
    const lesson = fixtureLesson();
    const deliberate: Lesson = {
      ...lesson,
      steps: lesson.steps.map((step) =>
        step.id !== 'step-03-model'
          ? step
          : {
              ...step,
              checkpoint: { kind: 'may-fail', because: '模型還沒有接到訓練迴圈' },
              verification: {
                attemptedAt: '2026-08-21T09:01:30.000Z',
                applied: { ok: 1, failed: [] },
                validate: { valid: false, errors: ['TrainingLoop 的 model 輸入沒有接'] },
                outcome: 'ok',
              },
            },
      ),
    };

    const md = renderMarkdown(deliberate);

    expect(md).toContain('> **這一步執行會報錯，這是故意的**：模型還沒有接到訓練迴圈');
    expect(md).toContain('> - 圖檢查：TrainingLoop 的 model 輸入沒有接');
    expect(md).not.toContain('這一步沒有通過驗證');
  });

  it('closes with the exercise: the brief, one hint per collapsed block, and the files', () => {
    const lesson = fixtureLesson();

    const md = renderMarkdown(lesson);

    expect(md).toContain('## 練習');
    expect(md).toContain(lesson.exercise.brief);
    expect(md).toContain(
      [
        '<details>',
        '<summary>提示 1</summary>',
        '',
        '資料集一次給出全部六萬張，訓練迴圈要的是一批一批。中間少了誰？',
        '',
        '</details>',
      ].join('\n'),
    );
    // One block each, so a student can open the first and stop there.
    expect(md.match(/<summary>提示 \d+<\/summary>/g)).toEqual([
      '<summary>提示 1</summary>',
      '<summary>提示 2</summary>',
    ]);
    expect(md).toContain('- 起始圖：`mnist-cnn.starter.json`');
    expect(md).toContain('- 解答說明：`answer-key.md`');
    expect(md).toContain('- 完整的圖：`mnist-cnn.answer.json`');
  });

  it('writes its own headings and labels in the lesson locale', () => {
    const md = renderMarkdown(englishLesson());

    expect(md).toContain('## The problem');
    expect(md).toContain('## Learning goals');
    expect(md).toContain('- Name the parts of a training pipeline, in order (steps 1)');
    expect(md).toContain('## Step 1: Wire it up and train');
    expect(md).toContain('**What the canvas should look like**: All four TrainingLoop inputs');
    expect(md).toContain('**Expected metrics**');
    expect(md).toContain('**What the run recorded**: succeeded, took 41.3 s. train_loss = 0.4127, steps = 50');
    expect(md).toContain('## Exercise');
    expect(md).toContain('<summary>Hint 1</summary>');
    expect(md).toContain('- Starter graph: `mnist-cnn-en.starter.json`');
    // Nothing from the other locale's table survives into an English lesson,
    // and CJK punctuation is the tell-tale.
    expect(md).not.toMatch(/[，。、（）：]/);
  });

  it('reads as one document, front matter to answer-file pointer', () => {
    // The named tests above each pin one rule; this pins the SHAPE — the order
    // of the sections and the blank lines between them, which is what makes the
    // difference between a document and a pile of fragments.
    expect(renderMarkdown(fixtureLesson())).toMatchSnapshot();
  });
});
