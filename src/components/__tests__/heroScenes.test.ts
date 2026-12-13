import { pickScene, sceneAfter, SCENE_COUNT, VIDEO_SCENES } from '../heroScenes';

describe('hero scene rotation', () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(() => jest.restoreAllMocks());

  it('opens on a random scene, then moves through every other one before coming back', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const visits = Array.from({ length: SCENE_COUNT + 1 }, () => pickScene());
    expect(visits).toEqual([2, 3, 4, 0, 1, 2]);
    expect(SCENE_COUNT).toBe(VIDEO_SCENES.length + 1);
  });

  it('never shows the same scene twice in a row', () => {
    for (let last = 0; last < SCENE_COUNT; last++) {
      expect(sceneAfter(String(last))).not.toBe(last);
    }
  });

  it('can open on any scene, the film included', () => {
    const firsts = Array.from({ length: SCENE_COUNT }, (_, i) => sceneAfter(null, () => i / SCENE_COUNT));
    expect(firsts).toEqual([0, 1, 2, 3, 4]);
    expect(sceneAfter(null, () => 0.9999)).toBe(SCENE_COUNT - 1);
  });

  it('picks at random for anything it did not store', () => {
    const random = () => 0.25;
    for (const junk of [null, 'banana', '-1', '1.5']) {
      expect(sceneAfter(junk, random)).toBe(1);
    }
    expect(sceneAfter(String(SCENE_COUNT - 1))).toBe(0);
  });

  it('still varies the scene when storage is blocked', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    jest.spyOn(Math, 'random').mockReturnValue(0.7);
    expect(pickScene()).toBe(3);
  });

  it('gives every video a wide and a tall cut', () => {
    for (const scene of VIDEO_SCENES) {
      expect(scene.src.wide).toBe(`/videos/hero/${scene.id}-wide.mp4`);
      expect(scene.src.tall).toBe(`/videos/hero/${scene.id}-tall.mp4`);
    }
  });
});
