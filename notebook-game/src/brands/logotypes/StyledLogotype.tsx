import type { LogotypeSpec } from './specTypes';

interface StyledLogotypeProps {
  spec: LogotypeSpec;
}

/** Pure typographic wordmark supporting varied accents and underline treatments — no symbol, no colored box. */
export function StyledLogotype({ spec }: StyledLogotypeProps) {
  const { rule } = spec;
  const isBracket = rule.kind === 'brackets';
  const isLeftBar = rule.kind === 'left-bar';

  return (
    <div
      className={`logotype logotype--styled${isBracket ? ' logotype--brackets' : ''}${isLeftBar ? ' logotype--leftbar' : ''}`}
      style={isBracket ? { ['--bracket' as string]: rule.color } : undefined}
      aria-label={`${spec.label} logo`}
    >
      {isLeftBar && (
        <span
          className="logotype-left-accent"
          style={{
            background: rule.bottom ? `linear-gradient(180deg, ${rule.top} 0%, ${rule.bottom} 100%)` : rule.top,
          }}
          aria-hidden="true"
        />
      )}

      <div className="logotype-styled-body">
        {rule.kind === 'overline' && (
          <div
            className="logotype-rule-overline"
            style={{
              width: rule.width ?? '100%',
              alignSelf: rule.align === 'right' ? 'flex-end' : rule.align === 'center' ? 'center' : 'flex-start',
            }}
            aria-hidden="true"
          >
            <span className="logotype-rule-overline-bar" style={{ background: rule.color }} />
            {rule.dot && <span className="logotype-rule-overline-dot" style={{ background: rule.dot }} />}
          </div>
        )}

        <div
          className="logotype-styled-row"
          style={{
            fontFamily: spec.font,
            fontSize: `${spec.size}px`,
            letterSpacing: spec.tracking,
            fontStyle: spec.italic ? 'italic' : undefined,
            textTransform: spec.uppercase ? 'uppercase' : undefined,
          }}
        >
          {spec.segments.map((seg, i) => (
            <span
              key={i}
              style={{
                color: seg.color,
                fontWeight: seg.weight ?? 700,
                opacity: seg.opacity,
                fontStyle: seg.italic ? 'italic' : undefined,
                letterSpacing: seg.spacing,
                ...(seg.underline
                  ? {
                      backgroundImage: seg.underline,
                      backgroundSize: '100% 3.5px',
                      backgroundPosition: 'left bottom',
                      backgroundRepeat: 'no-repeat',
                      paddingBottom: '6px',
                      borderRadius: '1px',
                    }
                  : null),
              }}
            >
              {seg.text}
            </span>
          ))}
          {rule.kind === 'inline-dot' && (
            <span
              className="logotype-inline-dot"
              style={{
                background: rule.color,
                width: `${rule.size ?? 7}px`,
                height: `${rule.size ?? 7}px`,
                borderRadius: rule.square ? '1.5px' : '50%',
              }}
              aria-hidden="true"
            />
          )}
          {rule.kind === 'cursor' && (
            <span
              className="logotype-cursor-block"
              style={{ background: rule.color }}
              aria-hidden="true"
            />
          )}
        </div>

        {rule.kind === 'solid' && (
          <span
            className="logotype-rule-solid"
            style={{
              background: rule.background,
              height: `${rule.height ?? 3}px`,
              borderRadius: `${rule.radius ?? 99}px`,
              width: rule.width ?? '100%',
              alignSelf: rule.align === 'right' ? 'flex-end' : rule.align === 'left' ? 'flex-start' : undefined,
            }}
            aria-hidden="true"
          />
        )}

        {rule.kind === 'split' && (
          <div className="logotype-rule-split" aria-hidden="true">
            <span
              style={{
                background: rule.left,
                flex: rule.leftFlex ?? 2,
                height: `${rule.height ?? 3}px`,
                transform: rule.skew ? 'skewX(-22deg)' : undefined,
              }}
            />
            <span
              style={{
                background: rule.right,
                flex: rule.rightFlex ?? 1,
                height: `${rule.height ?? 3}px`,
                transform: rule.skew ? 'skewX(-22deg)' : undefined,
              }}
            />
          </div>
        )}

        {rule.kind === 'dots' && (
          <div className="logotype-rule-dots" aria-hidden="true">
            {rule.colors.map((c, i) => (
              <span
                key={i}
                className="logotype-rule-dot"
                style={{ background: c, opacity: i === rule.colors.length - 1 ? 0.55 : 1 }}
              />
            ))}
            {rule.dash && <span className="logotype-rule-dash" style={{ background: rule.dash }} />}
          </div>
        )}

        {rule.kind === 'dot-end' && (
          <div className="logotype-rule-dotend" aria-hidden="true">
            <span className="logotype-rule-dotend-line" style={{ background: rule.line }} />
            <span className="logotype-rule-dotend-dot" style={{ background: rule.dot }} />
          </div>
        )}

        {rule.kind === 'double' && (
          <div className="logotype-rule-double" aria-hidden="true">
            <span style={{ background: rule.top, height: `${rule.topH ?? 2}px` }} />
            <span style={{ background: rule.bottom, height: `${rule.bottomH ?? 1.5}px` }} />
          </div>
        )}

        {rule.kind === 'dashed' && (
          <div className="logotype-rule-dashed" aria-hidden="true">
            <span
              className="logotype-rule-dashed-line"
              style={{ borderBottomColor: rule.color }}
            />
            {rule.dot && <span className="logotype-rule-dotend-dot" style={{ background: rule.dot }} />}
          </div>
        )}

        {rule.kind === 'step' && (
          <div className="logotype-rule-step" aria-hidden="true">
            {rule.colors.map((c, i) => (
              <span key={i} style={{ background: c }} />
            ))}
          </div>
        )}

        {rule.kind === 'wave' && (
          <svg
            className="logotype-rule-wave"
            viewBox="0 0 120 8"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 2 5 C 14 1 26 7.5 38 4 C 50 0.8 64 7.2 78 4 C 92 1 104 7 118 3.5"
              stroke={rule.color}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>
    </div>
  );
}
