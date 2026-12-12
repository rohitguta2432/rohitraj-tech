import { pickScene, sceneAfter, SCENE_COUNT, VIDEO_SCENES } from '../heroScenes';

describe('hero scene rotation', () => {
  beforeEach(() => window.localStorage.clear());

  it('opens on the film, then moves through every video before coming back', () => {
    const visits = Array.from({ length: SCENE_COUNT + 1 }, () => pickScene());
    expect(visits).toEqual([0, 1, 2, 3, 4, 0]);
    expect(SCENE_COUNT).toBe(VIDEO_SCENES.length + 1);
  });

  it('falls back to the film for anything it did not store', () => {
    expect(sceneAfter(null)).toBe(0);
    expect(sceneAfter('banana')).toBe(0);
    expect(sceneAfter('-1')).toBe(0);
    expect(sceneAfter('1.5')).toBe(0);
    expect(sceneAfter(String(SCENE_COUNT - 1))).toBe(0);
  });

  it('shows the film when storage is blocked', () => {
    const get = jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(pickScene()).toBe(0);
    get.mockRestore();
  });

  it('gives every video a wide and a tall cut', () => {
    for (const scene of VIDEO_SCENES) {
      expect(scene.src.wide).toBe(`/videos/hero/${scene.id}-wide.mp4`);
      expect(scene.src.tall).toBe(`/videos/hero/${scene.id}-tall.mp4`);
    }
  });
});
