import { describe, expect, it } from 'vitest';
import { renderAnswerKey } from './answerKey';
import { englishLesson, fixtureLesson } from './lessonFixture';
import type { Lesson, RemovedNode } from '../lesson/types';

function withRemoved(removed: RemovedNode[], hints: string[] = []): Lesson {
  const lesson = fixtureLesson();
  return { ...lesson, exercise: { ...lesson.exercise, removed, hints } };
}

const CONV: RemovedNode = {
  ref: 'dataloader',
  nodeId: 'n3',
  nodeType: 'DataLoader',
  params: { batch_size: 64, shuffle: true },
  position: { x: 220, y: 200 },
  edges: [
    { source: 'n2', sourceHandle: 'dataset', target: 'n3', targetHandle: 'dataset', outgoing: false },
    { source: 'n3', sourceHandle: 'dataloader', target: 'n7', targetHandle: 'dataloader', outgoing: true },
  ],
  rationale: '學生才會發現資料集跟一批資料不是同一件事。',
};

describe('answer key', () => {
  it('gives the node type and every parameter value', () => {
    // This is the file a teacher marks from, so a parameter that is missing
    // here is a parameter they have to reverse-engineer at the whiteboard.
    const out = renderAnswerKey(withRemoved([CONV]));

    expect(out).toContain('DataLoader');
    expect(out).toContain('batch_size');
    expect(out).toContain('64');
    expect(out).toContain('shuffle');
  });

  it('says which wires the missing node carried, and in which direction', () => {
    const out = renderAnswerKey(withRemoved([CONV]));

    expect(out).toContain('dataset');
    expect(out).toContain('dataloader');
  });

  it('explains why that gap was chosen', () => {
    // The rationale is what turns an answer key into something a teacher can
    // teach from: it names the misconception the gap is testing.
    const out = renderAnswerKey(withRemoved([CONV]));

    expect(out).toContain('資料集跟一批資料不是同一件事');
  });

  it('pairs each hint with the node it belongs to', () => {
    const second: RemovedNode = { ...CONV, ref: 'optimizer', nodeType: 'Optimizer', nodeId: 'n6' };
    const out = renderAnswerKey(withRemoved([CONV, second], ['第一個提示', '第二個提示']));

    const first = out.indexOf('第一個提示');
    const later = out.indexOf('第二個提示');
    expect(first).toBeGreaterThan(-1);
    expect(later).toBeGreaterThan(first);
    expect(out.indexOf('Optimizer')).toBeLessThan(later);
  });

  it('warns that the starter graph is meant to fail validation', () => {
    // Without this line the first thing a teacher does is report the starter
    // graph as broken, because the editor tells them it is.
    const out = renderAnswerKey(withRemoved([CONV]));

    expect(out).toMatch(/驗證|檢查/);
  });

  it('follows the lesson locale for the words it contributes itself', () => {
    const lesson = englishLesson();
    const out = renderAnswerKey({
      ...lesson,
      exercise: { ...lesson.exercise, removed: [CONV], hints: ['a nudge'] },
    });

    expect(out).toContain('Answer key');
    expect(out).not.toContain('解答');
  });

  it('handles a lesson with no gaps rather than emitting a headless document', () => {
    const out = renderAnswerKey(withRemoved([]));

    expect(out.trim().length).toBeGreaterThan(0);
    expect(out).not.toContain('undefined');
  });

  it('renders a node with no parameters without an empty table', () => {
    const bare: RemovedNode = { ...CONV, params: {}, edges: [] };

    const out = renderAnswerKey(withRemoved([bare]));

    expect(out).not.toContain('undefined');
    expect(out).toContain('DataLoader');
  });
});

/**
 * The same renderer, against the exercise the pipeline really produces:
 * `punchHoles` output, whose edges name their ends by RAW NODE ID and whose
 * order is the order a student is meant to restore the gaps in.
 */
describe('answer key, on the punched MNIST exercise', () => {
  it('lists the gaps in the order a student should restore them, by ref and type', () => {
    const out = renderAnswerKey(fixtureLesson());

    expect(out.match(/^## .*$/gm)).toEqual([
      '## 第 1 個缺口：dataloader（DataLoader）',
      '## 第 2 個缺口：optimizer（Optimizer）',
    ]);
  });

  it('names each wire by the ref the lesson uses, never by the raw node id', () => {
    // The graph calls these nodes `model` and `train_loop`; the lesson, the
    // hints and the prose all call them `sequentialmodel` and `trainingloop`.
    // A real id is a fresh UUID every time the graph is rebuilt, so an answer
    // key that printed one would be naming something the teacher cannot see.
    const out = renderAnswerKey(fixtureLesson());

    expect(out).toContain('從 dataset 的 dataset 接進本節點的 dataset');
    expect(out).toContain('從本節點的 dataloader 接到 trainingloop 的 dataloader');
    expect(out).toContain('從 sequentialmodel 的 model 接進本節點的 model');
    expect(out).not.toContain('train_loop');
  });

  it('carries the rationale and the hint the fixture actually wrote', () => {
    const out = renderAnswerKey(fixtureLesson());

    expect(out).toContain(
      '把 DataLoader 拿掉，學生才會發現「資料集」跟「一批資料」不是同一件事',
    );
    expect(out).toContain('資料集一次給出全部六萬張，訓練迴圈要的是一批一批。中間少了誰？');
  });

  it('reminds the teacher that the starter graph is meant to fail', () => {
    const out = renderAnswerKey(fixtureLesson());

    expect(out).toContain('起始圖**本來就通不過驗證**');
  });

  it('spells out a parameter too long for a list instead of truncating the answer', () => {
    // SequentialModel keeps its whole architecture in one `layers` string. In a
    // bullet it would run off the page, but this is the file a teacher marks
    // from: an answer cut off at 117 characters is not an answer.
    const lesson = fixtureLesson();
    const model = lesson.finalGraph.nodes.find((n) => n.type === 'SequentialModel')!;
    const withModelGap: Lesson = {
      ...lesson,
      exercise: {
        ...lesson.exercise,
        removed: [
          {
            ref: 'sequentialmodel',
            nodeId: model.id,
            nodeType: model.type,
            params: model.data.params,
            position: model.position,
            edges: [],
            rationale: '模型是整堂課的主角。',
          },
        ],
        hints: ['層數和通道數都寫在 layers 裡。'],
      },
    };

    const out = renderAnswerKey(withModelGap);

    expect(out).toContain('`layers` =');
    expect(out).toContain('"out_channels":32');
    expect(out).not.toContain('...');
  });
  it('punctuates its own labels in the lesson locale, not in ASCII', () => {
    const out = renderAnswerKey(fixtureLesson());

    expect(out).toContain('# 解答說明：用 MNIST 訓練一個小型卷積網路');
    expect(out).toContain('**為什麼挖這裡**：把 DataLoader 拿掉');
    expect(out).toContain('**提示**：資料集一次給出全部六萬張');
  });
});
