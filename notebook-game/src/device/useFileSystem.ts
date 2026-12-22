import { useMemo } from 'react';
import { useGame } from '../game/store';
import { FILE_SYSTEMS } from '../os/data/files';
import { useDevice } from './DeviceContext';
import { victimFiles } from './victimFiles';

/** Files of the notebook on screen: the story's on the received one, the sample ones elsewhere. */
export function useFileSystem() {
  const profile = useGame((s) => s.osProfile);
  const story = useGame((s) => s.currentStory);
  const owner = useDevice();
  return useMemo(
    () => (owner === 'victim' && story ? victimFiles(story) : FILE_SYSTEMS[profile]),
    [owner, story, profile],
  );
}
