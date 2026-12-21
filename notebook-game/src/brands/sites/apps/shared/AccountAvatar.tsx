import { ProcImage } from '../../../../photos/ProcImage';

interface AccountAvatarProps {
  /** Stable seed for the procedural avatar (usually the person's name). */
  seed: string;
  large?: boolean;
  className?: string;
}

/** Procedural avatar for a person/account, sized like the shared .bs-gh-avatar. */
export function AccountAvatar({ seed, large = false, className = '' }: AccountAvatarProps) {
  return (
    <ProcImage
      kind="avatar"
      seed={seed}
      alt=""
      className={`bs-gh-avatar bs-gh-avatar--img${large ? ' bs-gh-avatar--lg' : ''} ${className}`.trim()}
    />
  );
}
