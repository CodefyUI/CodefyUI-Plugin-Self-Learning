import { describe, expect, it } from 'vitest';
import { buildLessonArchive, lessonArchiveFiles } from './lessonArchive';
import { fixtureLesson } from '../render/lessonFixture';
import type { Lesson } from '../lesson/types';

const AT = new Date('2026-08-21T13:50:32Z');

function png(byte: number): Uint8Array {
  return new Uint8Array([0x89, 0x50, 0x4e, 0x47, byte]);
}

function lessonWithShots(): { lesson: Lesson; images: Map<string, Uint8Array> } {
  const base = fixtureLesson();
  const lesson: Lesson = {
    ...base,
    steps: base.steps.map((s, i) => ({
      ...s,
      screenshot: {
        asset: `images/step-${String(i + 1).padStart(2, '0')}.png`,
        width: 800, height: 400, alt: `${s.title}`, highlight: [],
      },
    })),
  };
  const images = new Map(
    lesson.steps.map((s, i) => [s.screenshot!.asset, png(i)] as const),
  );
  return { lesson, images };
}

const paths = (lesson: Lesson, images: Map<string, Uint8Array>) =>
  lessonArchiveFiles(lesson, images, () => 'data:image/png;base64,AA').map((f) => f.path);

describe('lesson archive', () => {
  it('carries the lesson in every form the teacher might want it', () => {
    const { lesson, images } = lessonWithShots();

    const got = paths(lesson, images);

    expect(got).toContain('lesson.md');
    // The printable page rides along so a PDF can be re-made later without
    // the plugin, which is what makes "click print yourself" acceptable.
    expect(got).toContain('lesson.html');
    expect(got).toContain('lesson.json');
    expect(got).toContain('graph.json');
    expect(got).toContain('README.txt');
  });

  it('names the exercise files exactly as the lesson text links to them', () => {
    // The markdown points at these by name. A mismatch here is a lesson whose
    // own instructions reference a file that is not in the archive.
    const { lesson, images } = lessonWithShots();

    const got = paths(lesson, images);

    expect(got).toContain(`${lesson.id}.starter.json`);
    expect(got).toContain(`${lesson.id}.answer.json`);
    expect(got).toContain('answer-key.md');
  });

  it('puts each screenshot where its step says it is', () => {
    const { lesson, images } = lessonWithShots();

    const got = paths(lesson, images);

    for (const step of lesson.steps) expect(got).toContain(step.screenshot!.asset);
  });

  it('leaves out a step whose picture was never taken, rather than writing an empty file', () => {
    const { lesson, images } = lessonWithShots();
    images.delete(lesson.steps[0]!.screenshot!.asset);

    const got = paths(lesson, images);

    expect(got).not.toContain(lesson.steps[0]!.screenshot!.asset);
    expect(got).toContain(lesson.steps[1]!.screenshot!.asset);
  });

  it('embeds the pictures in the printable page, since it has to stand alone', () => {
    const { lesson, images } = lessonWithShots();

    const files = lessonArchiveFiles(lesson, images, () => 'data:image/png;base64,QUJD');
    const html = new TextDecoder().decode(
      files.find((f) => f.path === 'lesson.html')!.bytes,
    );

    expect(html).toContain('data:image/png;base64,QUJD');
    expect(html).not.toContain('src="images/');
  });

  it('writes the README in the lesson language', () => {
    const { lesson, images } = lessonWithShots();

    const files = lessonArchiveFiles(lesson, images, () => '');
    const readme = new TextDecoder().decode(
      files.find((f) => f.path === 'README.txt')!.bytes,
    );

    expect(readme).toContain('lesson.md');
    expect(readme).toMatch(/教材|練習/);
  });

  it('produces a named archive whose bytes are a real zip', () => {
    const { lesson, images } = lessonWithShots();

    const { name, bytes } = buildLessonArchive(lesson, images, () => '', AT);

    expect(name).toBe(`lesson-${lesson.id}-20260821.zip`);
    expect(Array.from(bytes.slice(0, 4))).toEqual([0x50, 0x4b, 0x03, 0x04]);
  });

  it('keeps lesson.json free of image bytes, so it stays readable', () => {
    // The whole point of referencing screenshots by key: a Lesson with base64
    // PNGs inside stops being diffable and stops fitting in storage.
    const { lesson, images } = lessonWithShots();

    const files = lessonArchiveFiles(lesson, images, () => 'data:image/png;base64,QUJD');
    const json = new TextDecoder().decode(
      files.find((f) => f.path === 'lesson.json')!.bytes,
    );

    expect(json).not.toContain('base64');
    expect(JSON.parse(json).steps).toHaveLength(lesson.steps.length);
  });
});
