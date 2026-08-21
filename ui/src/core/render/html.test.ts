import { describe, expect, it } from 'vitest';
import { renderPrintableHtml } from './html';
import { englishLesson, fixtureLesson } from './lessonFixture';
import type { Lesson, LessonStep } from '../lesson/types';

/** No assets at all: the renderer must still produce a whole document. */
const noAssets = () => undefined;

describe('renderPrintableHtml', () => {
  it('emits one complete document, titled and tagged with the lesson locale', () => {
    const html = renderPrintableHtml(fixtureLesson(), noAssets);

    expect(html.startsWith('<!DOCTYPE html>')).toBe(true);
    expect(html).toContain('<html lang="zh-TW">');
    expect(html).toContain('<meta charset="utf-8">');
    expect(html).toContain('<title>用 MNIST 訓練一個小型卷積網路</title>');
    expect(html.trimEnd().endsWith('</html>')).toBe(true);
  });

  it('carries the print rules a lesson needs to paginate and keep its colours', () => {
    const html = renderPrintableHtml(fixtureLesson(), noAssets);

    expect(html).toContain('<style>');
    expect(html).toContain('@page { size: A4; margin: 18mm 16mm; }');
    expect(html).toContain(
      '"Noto Sans TC","PingFang TC","Microsoft JhengHei","Heiti TC", system-ui, sans-serif',
    );
    expect(html).toContain('line-height: 1.75');
    expect(html).toContain('.step { break-inside: avoid; }');
    expect(html).toContain('h1,h2,h3 { break-after: avoid; }');
    // Without this Chrome drops the dark background of the canvas screenshots.
    expect(html).toContain('print-color-adjust: exact');
    // Inline only: a linked stylesheet would not survive being emailed.
    expect(html).not.toContain('<link');
  });

  it('lays out the heading, who it is for, the problem, the goals and one section per step', () => {
    const html = renderPrintableHtml(fixtureLesson(), noAssets);

    expect(html).toContain('<h1>用 MNIST 訓練一個小型卷積網路</h1>');
    expect(html).toContain('<span>對象：修過一學期 Python、第一次接觸深度學習的大學部學生</span>');
    expect(html).toContain('<span>約 35 分鐘</span>');
    expect(html).toContain('先備知識：知道什麼是陣列與迴圈、看得懂「訓練資料」與「測試資料」的差別');
    expect(html).toContain('<h2>這堂課要解決的問題</h2>');
    expect(html).toContain('<h2>學習目標</h2>');
    expect(html).toContain('<li>會用損失曲線判斷模型到底有沒有在學（步驟 6）</li>');
    expect(html.match(/<section class="step">/g)).toHaveLength(6);
    expect(html).toContain('<h2>步驟 2：分批：加上 DataLoader</h2>');
    expect(html).toContain('<p class="summary">一次餵六萬張會爆記憶體，所以把資料切成小批。</p>');
    // The body is annotated here too, and turned into real paragraphs.
    expect(html).toContain(
      '<p>DataLoader 把資料集（dataset）切成一小批一小批（batch）送出去。這裡把 <code>batch_size</code> 設成 64，意思是每次拿 64 張圖一起算。</p>',
    );
    expect(html).toContain(
      '<p class="expected"><strong>畫布應該長這樣</strong>：Dataset 後面多了一格 DataLoader，兩者之間一條資料線。</p>',
    );
  });

  it('embeds each screenshot as the data: URL the caller hands back', () => {
    const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAAB';

    const html = renderPrintableHtml(fixtureLesson(), (asset) =>
      asset === 'step-03-model.png' ? png : undefined,
    );

    expect(html).toContain(
      `<img src="${png}" alt="第 3 步完成後的畫布：畫布上多了一格 SequentialModel，還沒有接線。"`
        + ' width="1600" height="900">',
    );
    expect(html.match(/<img /g)).toHaveLength(1);
  });

  it('degrades a screenshot with no bytes to its alt text, not a broken image', () => {
    const html = renderPrintableHtml(fixtureLesson(), noAssets);

    expect(html).not.toContain('<img');
    expect(html).toContain(
      '<p class="missing">第 1 步完成後的畫布：畫布上有兩格：Start 和 Dataset，中間一條觸發線。</p>',
    );
  });

  it('escapes lesson text, so markup in a body is printed rather than executed', () => {
    const lesson = fixtureLesson();
    const hostile: Lesson = {
      ...lesson,
      title: '一堂 <script>alert(1)</script> 的課',
      steps: lesson.steps.map((step) =>
        step.id !== 'step-01-data'
          ? step
          : {
              ...step,
              body: [
                '這個節點的名字是 <Start>，尖括號要照樣印出來。',
                '',
                '```python',
                'if a < b and c > d:  # <script>alert("x")</script>',
                '    print("安全")',
                '```',
              ].join('\n'),
            },
      ),
    };

    const html = renderPrintableHtml(hostile, noAssets);

    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(html).toContain('<p>這個節點的名字是 &lt;Start&gt;，尖括號要照樣印出來。</p>');
    expect(html).toContain(
      '<pre><code>if a &lt; b and c &gt; d:  # &lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;\n'
        + '    print(&quot;安全&quot;)</code></pre>',
    );
  });

  it('prints a milestone as what was expected and what the run recorded', () => {
    const html = renderPrintableHtml(fixtureLesson(), noAssets);

    expect(html).toContain('<strong>預期數值</strong>');
    expect(html).toContain(
      '<li>train_loss ≤ 2（隨機猜十個類別的損失大約是 ln(10) ≈ 2.30；50 批之後應該明顯低於這個數字。）</li>',
    );
    expect(html).toContain(
      '<p class="recorded"><strong>實際執行結果</strong>：成功，花了 41.3 秒。'
        + 'train_loss = 0.4127、steps = 50</p>',
    );
    expect(html.match(/<strong>預期數值<\/strong>/g)).toHaveLength(2);
  });

  it('never prints a failed step as if it worked, and marks a deliberate error as deliberate', () => {
    const lesson = fixtureLesson();
    const mixed: Lesson = {
      ...lesson,
      steps: lesson.steps.map((step): LessonStep => {
        if (step.id === 'step-03-model') {
          return {
            ...step,
            checkpoint: { kind: 'may-fail', because: '模型還沒有接到訓練迴圈' },
            verification: {
              ...step.verification!,
              validate: { valid: false, errors: ['TrainingLoop 的 model 輸入沒有接'] },
            },
          };
        }
        if (step.id === 'step-06-visualise') {
          return {
            ...step,
            verification: {
              ...step.verification!,
              run: { ...step.verification!.run!, unmet: ['train_loss 沒有低於 2'] },
              outcome: 'soft-fail',
            },
          };
        }
        return step;
      }),
    };

    const html = renderPrintableHtml(mixed, noAssets);

    expect(html).toContain('<div class="warn">');
    expect(html).toContain('<strong>這一步沒有通過驗證</strong>');
    expect(html).toContain('<li>沒有達到的預期：train_loss 沒有低於 2</li>');
    expect(html).toContain(
      '<p><strong>這一步執行會報錯，這是故意的</strong>：模型還沒有接到訓練迴圈</p>',
    );
    expect(html).toContain('<li>圖檢查：TrainingLoop 的 model 輸入沒有接</li>');
  });

  it('prints the exercise with every hint open, because paper cannot expand anything', () => {
    const lesson = fixtureLesson();

    const html = renderPrintableHtml(lesson, noAssets);

    expect(html).toContain('<h2>練習</h2>');
    expect(html).toContain(`<p>${lesson.exercise.brief}</p>`);
    // <details> would print collapsed, and the hints would be missing from the
    // handout with nothing to show that they had been left out.
    expect(html).not.toContain('<details');
    expect(html).toContain('<h3>提示 1</h3>');
    expect(html.match(/<div class="hint">/g)).toHaveLength(2);
    expect(html).toContain('mnist-cnn.starter.json');
    expect(html).toContain('answer-key.md');
  });

  it('is self-contained: nothing to fetch, and no path into an images folder', () => {
    // The teacher opens this from a download folder, or emails it to a
    // colleague. Anything it has to go and get is a blank space on the page.
    const html = renderPrintableHtml(fixtureLesson(), () => 'data:image/png;base64,AAAA');

    expect(html).not.toContain('http://');
    expect(html).not.toContain('https://');
    expect(html).not.toContain('src="images/');
  });

  it('writes its own headings and labels in the lesson locale', () => {
    const html = renderPrintableHtml(englishLesson(), noAssets);

    expect(html).toContain('<html lang="en">');
    expect(html).toContain('<h2>The problem</h2>');
    expect(html).toContain('<h2>Learning goals</h2>');
    expect(html).toContain('<h2>Step 1: Wire it up and train</h2>');
    expect(html).toContain('<strong>Expected metrics</strong>');
    expect(html).toContain(
      '<strong>What the run recorded</strong>: succeeded, took 41.3 s. train_loss = 0.4127, steps = 50</p>',
    );
    expect(html).toContain('<h3>Hint 1</h3>');
    expect(html).toContain('<li>Starter graph: mnist-cnn-en.starter.json</li>');
    expect(html).not.toMatch(/[，。、（）：]/);
  });
});
