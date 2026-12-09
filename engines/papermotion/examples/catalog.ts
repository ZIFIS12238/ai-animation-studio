import type { Stage } from '../src';

/** Builds a scene's stage on a canvas; URL params allow per-scene options. */
export type MakeStage = (canvas: HTMLCanvasElement, params: URLSearchParams) => Stage;

/**
 * Every scene in this project, by name. Scenes load lazily, so this list can be read anywhere
 * (the player, the render scripts) without pulling in the scenes themselves. Register new ones here.
 */
const HERE: Record<string, () => Promise<MakeStage>> = {
  scarlet_moon_episode13: async () => { const {ScarletMoonFinaleEpisode}=await import('./scarlet_moon/finale'); return canvas=>new ScarletMoonFinaleEpisode(canvas,'13'); },
  scarlet_moon_episode14: async () => { const {ScarletMoonFinaleEpisode}=await import('./scarlet_moon/finale'); return canvas=>new ScarletMoonFinaleEpisode(canvas,'14'); },
  scarlet_moon_episode15: async () => { const {ScarletMoonFinaleEpisode}=await import('./scarlet_moon/finale'); return canvas=>new ScarletMoonFinaleEpisode(canvas,'15'); },
  scarlet_moon_episode16: async () => { const {ScarletMoonFinaleEpisode}=await import('./scarlet_moon/finale'); return canvas=>new ScarletMoonFinaleEpisode(canvas,'16'); },
  scarlet_moon_episode17: async () => { const {ScarletMoonFinaleEpisode}=await import('./scarlet_moon/finale'); return canvas=>new ScarletMoonFinaleEpisode(canvas,'17'); },
  scarlet_moon_episode18: async () => { const {ScarletMoonFinaleEpisode}=await import('./scarlet_moon/finale'); return canvas=>new ScarletMoonFinaleEpisode(canvas,'18'); },
  scarlet_moon_episode19: async () => { const {ScarletMoonFinaleEpisode}=await import('./scarlet_moon/finale'); return canvas=>new ScarletMoonFinaleEpisode(canvas,'19'); },
  scarlet_moon_episode20: async () => { const {ScarletMoonFinaleEpisode}=await import('./scarlet_moon/finale'); return canvas=>new ScarletMoonFinaleEpisode(canvas,'20'); },
  scarlet_moon_episode21: async () => { const {ScarletMoonFinaleEpisode}=await import('./scarlet_moon/finale'); return canvas=>new ScarletMoonFinaleEpisode(canvas,'21'); },
  scarlet_moon_episode22: async () => { const {ScarletMoonFinaleEpisode}=await import('./scarlet_moon/finale'); return canvas=>new ScarletMoonFinaleEpisode(canvas,'22'); },
  scarlet_moon_episode23: async () => { const {ScarletMoonFinaleEpisode}=await import('./scarlet_moon/finale'); return canvas=>new ScarletMoonFinaleEpisode(canvas,'23'); },
  scarlet_moon_episode24: async () => { const {ScarletMoonFinaleEpisode}=await import('./scarlet_moon/finale'); return canvas=>new ScarletMoonFinaleEpisode(canvas,'24'); },
  scarlet_moon_episode03: async () => { const {ScarletMoonSeasonEpisode}=await import('./scarlet_moon/season'); return canvas=>new ScarletMoonSeasonEpisode(canvas,'03'); },
  scarlet_moon_episode04: async () => { const {ScarletMoonSeasonEpisode}=await import('./scarlet_moon/season'); return canvas=>new ScarletMoonSeasonEpisode(canvas,'04'); },
  scarlet_moon_episode05: async () => { const {ScarletMoonSeasonEpisode}=await import('./scarlet_moon/season'); return canvas=>new ScarletMoonSeasonEpisode(canvas,'05'); },
  scarlet_moon_episode06: async () => { const {ScarletMoonSeasonEpisode}=await import('./scarlet_moon/season'); return canvas=>new ScarletMoonSeasonEpisode(canvas,'06'); },
  scarlet_moon_episode07: async () => { const {ScarletMoonSeasonEpisode}=await import('./scarlet_moon/season'); return canvas=>new ScarletMoonSeasonEpisode(canvas,'07'); },
  scarlet_moon_episode08: async () => { const {ScarletMoonSeasonEpisode}=await import('./scarlet_moon/season'); return canvas=>new ScarletMoonSeasonEpisode(canvas,'08'); },
  scarlet_moon_episode09: async () => { const {ScarletMoonSeasonEpisode}=await import('./scarlet_moon/season'); return canvas=>new ScarletMoonSeasonEpisode(canvas,'09'); },
  scarlet_moon_episode10: async () => { const {ScarletMoonSeasonEpisode}=await import('./scarlet_moon/season'); return canvas=>new ScarletMoonSeasonEpisode(canvas,'10'); },
  scarlet_moon_episode11: async () => { const {ScarletMoonSeasonEpisode}=await import('./scarlet_moon/season'); return canvas=>new ScarletMoonSeasonEpisode(canvas,'11'); },
  scarlet_moon_episode12: async () => { const {ScarletMoonSeasonEpisode}=await import('./scarlet_moon/season'); return canvas=>new ScarletMoonSeasonEpisode(canvas,'12'); },
  scarlet_moon_episode02: async () => {
    const { ScarletMoonEpisode02 } = await import('./scarlet_moon/second');
    return canvas => new ScarletMoonEpisode02(canvas);
  },
  scarlet_moon_episode01: async () => {
    const { ScarletMoonEpisode01 } = await import('./scarlet_moon/episode01');
    return canvas => new ScarletMoonEpisode01(canvas);
  },
  scarlet_moon: async () => {
    const { ScarletMoonArtTest } = await import('./scarlet_moon/main');
    return canvas => new ScarletMoonArtTest(canvas);
  },
  san_laguna_episode01: async () => {
    const { SanLagunaEpisode01 } = await import('./san_laguna_episode01/main');
    return canvas => new SanLagunaEpisode01(canvas);
  },
  san_laguna_drive: async () => {
    const { SanLagunaDrive } = await import('./san_laguna_drive/main');
    return canvas => new SanLagunaDrive(canvas);
  },
  adult_sitcom_apartment: async () => {
    const { AdultSitcomScene } = await import('./adult_sitcom_apartment/main');
    return canvas => new AdultSitcomScene(canvas);
  },
  hello: async () => {
    const { HelloScene } = await import('./hello/main');
    return canvas => new HelloScene(canvas);
  },
  smoke: async () => {
    const { SmokeScene } = await import('./smoke/main');
    return canvas => new SmokeScene(canvas);
  },
  plane: async () => {
    const { PlaneScene } = await import('./plane/main');
    return canvas => new PlaneScene(canvas);
  },
  showcase: async () => {
    const { ShowcaseScene } = await import('./showcase/main');
    return canvas => new ShowcaseScene(canvas);
  },
  diorama: async () => {
    const { DioramaScene } = await import('./diorama/main');
    return canvas => new DioramaScene(canvas);
  },
  diorama_three: async () => {
    const [{ DioramaScene }, { DioramaGL }] = await Promise.all([import('./diorama/main'), import('../src/three')]);
    return canvas => new DioramaScene(canvas, (w, h) => new DioramaGL(w, h));
  },
  plane25d: async () => {
    const { PlaneScene } = await import('./plane/main'), { depthCamera } = await import('./plane/depth');
    return canvas => new PlaneScene(canvas, { camera: depthCamera });
  },
  ubc25d: async () => {
    const { UbcScene } = await import('./ubc/main'), { depthCamera } = await import('./ubc/depth');
    return canvas => new UbcScene(canvas, { camera: depthCamera });
  },
  tutorial: async () => {
    // The narration (public/voice/tutorial.flac and .json, from tools/voice/narrate.py) is decoded before the stage is built.
    const { TutorialScene, loadVoice } = await import('./tutorial/main');
    const voice = await loadVoice('voice/tutorial.flac');
    return canvas => new TutorialScene(canvas, voice);
  },
  ubc: async () => {
    const { UbcScene } = await import('./ubc/main');
    return canvas => new UbcScene(canvas);
  },
};

/**
 * Films kept out of this public repository (client work, personal films) go in `examples/local/`, which git
 * ignores: usually a link to a folder of a private repository (`ln -s ~/private-repo/films examples/local`). If it
 * holds a `catalog.ts` exporting `EXAMPLES`, those films are listed with these, for the player and every script.
 */
const LOCAL_CATALOG = './local/catalog.ts';
const LOCAL: Record<string, () => Promise<MakeStage>> = await import(/* @vite-ignore */ LOCAL_CATALOG).then(m => m.EXAMPLES ?? {}, () => ({}));

export const EXAMPLES: Record<string, () => Promise<MakeStage>> = { ...HERE, ...LOCAL };
