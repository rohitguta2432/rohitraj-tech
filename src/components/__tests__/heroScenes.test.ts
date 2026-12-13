import { FIRST_SCENE, pickScene, sceneAfter, SCENE_COUNT, VIDEO_SCENES } from '../heroScenes';

describe('hero scene rotation', () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(() => jest.restoreAllMocks());

  it('opens on Rain District for everyone', () => {
    expect(VIDEO_SCENES[FIRST_SCENE - 1].id).toBe('orbit');
    expect(pickScene()).toBe(FIRST_SCENE);
  });

  it('then moves through every other scene before coming back', () => {
    const visits = Array.from({ length: SCENE_COUNT + 1 }, () => pickScene());
    expect(visits).toEqual([1, 2, 3, 4, 0, 1]);
    expect(SCENE_COUNT).toBe(VIDEO_SCENES.length + 1);
  });

  it('never shows the same scene twice in a row', () => {
    for (let last = 0; last < SCENE_COUNT; last++) {
      expect(sceneAfter(String(last))).not.toBe(last);
    }
  });

  it('starts over at the first scene for anything it did not store', () => {
    for (const junk of [null, 'banana', '-1', '1.5']) {
      expect(sceneAfter(junk)).toBe(FIRST_SCENE);
    }
    expect(sceneAfter(String(SCENE_COUNT - 1))).toBe(0);
  });

  it('shows the first scene when storage is blocked', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(pickScene()).toBe(FIRST_SCENE);
  });

  it('gives every video a wide and a tall cut', () => {
    for (const scene of VIDEO_SCENES) {
      expect(scene.src.wide).toBe(`/videos/hero/${scene.id}-wide.mp4`);
      expect(scene.src.tall).toBe(`/videos/hero/${scene.id}-tall.mp4`);
    }
  });
});
