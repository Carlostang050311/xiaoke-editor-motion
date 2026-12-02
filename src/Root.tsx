import {Composition} from 'remotion';
import {XiaokeEditor} from './XiaokeEditor';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="XiaokeEditor"
      component={XiaokeEditor}
      durationInFrames={900}
      fps={30}
      width={1280}
      height={720}
    />
  );
};
