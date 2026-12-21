/**
 * Files sort game (work minigame): procedural rounds drawn from a seed.
 * Each round picks 3 folder themes and deals 3 files into each theme's
 * folder. Extension pools are disjoint across themes, so a file's correct
 * folder is never ambiguous. Mirrors the OS marching order of the other
 * work games: data and drawing in `.ts`, component only renders it.
 */

export type FilerGameIcon =
  | 'image'
  | 'text'
  | 'music'
  | 'video'
  | 'sheet'
  | 'archive'
  | 'code'
  | 'book'
  | 'design';

export interface FilerGameFolder {
  id: string;
  label: string;
  icon: FilerGameIcon;
}

export interface FilerGameFile {
  id: string;
  name: string;
  extension: string;
  icon: FilerGameIcon;
  /** Id of the folder this file belongs to. */
  folderId: string;
}

export interface FilerGameRound {
  folders: FilerGameFolder[];
  /** The 9 loose files, shuffled. */
  files: FilerGameFile[];
}

interface Theme {
  id: string;
  label: string;
  icon: FilerGameIcon;
  extensions: string[];
  stems: string[];
}

const THEMES: Theme[] = [
  { id: 'photos', label: 'Photos', icon: 'image', extensions: ['jpg', 'png', 'heic', 'raw'], stems: ['beach_day', 'birthday_cake', 'mountain_trip', 'city_night', 'garden_party', 'lake_house', 'sunset_walk', 'family_lunch'] },
  { id: 'documents', label: 'Documents', icon: 'text', extensions: ['pdf', 'docx', 'txt', 'md'], stems: ['meeting_notes', 'project_brief', 'budget_plan', 'holiday_request', 'team_update', 'invoice_draft', 'work_log', 'welcome_letter'] },
  { id: 'music', label: 'Music', icon: 'music', extensions: ['mp3', 'wav', 'flac', 'ogg'], stems: ['morning_run', 'rainy_evening', 'focus_mix', 'road_trip', 'night_drive', 'summer_party', 'deep_work', 'wind_down'] },
  { id: 'videos', label: 'Videos', icon: 'video', extensions: ['mp4', 'mov', 'mkv', 'webm'], stems: ['concert_clip', 'tutorial_intro', 'family_video', 'travel_reel', 'gameplay_run', 'interview_cut', 'timelapse', 'behind_scenes'] },
  { id: 'sheets', label: 'Sheets', icon: 'sheet', extensions: ['csv', 'xlsx', 'ods', 'tsv'], stems: ['march_budget', 'sales_report', 'stock_levels', 'payroll_2026', 'project_costs', 'inventory', 'energy_use', 'rent_tracker'] },
  { id: 'archives', label: 'Archives', icon: 'archive', extensions: ['zip', 'rar', '7z', 'tar'], stems: ['full_backup', 'old_projects', 'photo_dump', 'website_files', 'moving_box', 'client_handover', 'season_export', 'app_bundle'] },
  { id: 'code', label: 'Code', icon: 'code', extensions: ['ts', 'tsx', 'js', 'py'], stems: ['main_app', 'game_engine', 'data_loader', 'ui_screen', 'save_system', 'path_finder', 'chat_widget', 'level_gen'] },
  { id: 'books', label: 'Books', icon: 'book', extensions: ['epub', 'mobi', 'azw3'], stems: ['the_old_house', 'river_stories', 'winter_tales', 'lost_letters', 'clear_sky', 'quiet_town', 'the_last_train', 'paper_moon'] },
  { id: 'design', label: 'Design', icon: 'design', extensions: ['psd', 'fig', 'svg', 'ai'], stems: ['logo_sketch', 'poster_v1', 'app_mockup', 'brand_board', 'hero_banner', 'icon_set', 'brochure', 'cover_art'] },
];

/** Small seeded RNG (mulberry32): one seed draws the whole round. */
function rng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(arr: readonly T[], rand: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Draws a round: 3 folder themes, 9 loose files (3 per folder), shuffled. */
export function drawFilerGame(seed = Math.floor(Math.random() * 2 ** 32)): FilerGameRound {
  const rand = rng(seed);
  const themes = shuffled(THEMES, rand).slice(0, 3);

  const folders: FilerGameFolder[] = themes.map((theme) => ({
    id: theme.id,
    label: theme.label,
    icon: theme.icon,
  }));

  const files: FilerGameFile[] = [];
  for (const theme of themes) {
    const stems = shuffled(theme.stems, rand).slice(0, 3);
    const extensions = shuffled(theme.extensions, rand);
    stems.forEach((stem, i) => {
      const extension = extensions[i % extensions.length];
      files.push({
        id: `file-${files.length}`,
        name: `${stem}.${extension}`,
        extension,
        icon: theme.icon,
        folderId: theme.id,
      });
    });
  }

  return { folders, files: shuffled(files, rand) };
}
