import React from 'react';
import { PROFILE, STUDIO_ASSETS } from '../data/profile';

interface LanyardBadgeProps {
  badgeRef?: React.RefObject<HTMLDivElement | null>;
  className?: string;
  style?: React.CSSProperties;
  onPointerEnterHit?: () => void;
  interactive?: boolean;
}

export const LanyardBadge: React.FC<LanyardBadgeProps> = ({
  badgeRef,
  className = '',
  style,
  onPointerEnterHit,
  interactive = true,
}) => {
  return (
    <div ref={badgeRef} className={`badge-wrap ${className}`} style={style}>
      <img
        className="badge-img"
        src={STUDIO_ASSETS.badge}
        alt="Lanyard engineer ID badge"
        referrerPolicy="no-referrer"
        draggable={false}
      />
      <div className="badge-card">
        <h4>
          ENGINEER
          <br />
          CARD
        </h4>
        <div className="yr">2026</div>
        <div className="role">{PROFILE.roleLine}</div>
        <div
          className="ph"
          style={{
            backgroundImage: `url("${PROFILE.photoUrl}")`,
            backgroundSize: 'cover',
            backgroundPosition: '50% 20%',
          }}
          aria-label="Afjal Khan portrait"
        />
        <div className="row">
          <span>NAME</span>
          <b>{PROFILE.fullName.toUpperCase()}</b>
        </div>
        <div className="row">
          <span>FOCUS</span>
          <b>LLM &amp; FULL STACK</b>
        </div>
        <div className="row">
          <span>GITHUB</span>
          <b>{PROFILE.githubHandle.toUpperCase()}</b>
        </div>
        <div className="row">
          <span>EMAIL</span>
          <b>{PROFILE.email.toUpperCase()}</b>
        </div>
      </div>
      {interactive && (
        <button
          type="button"
          className="badge-hit"
          aria-label="Swing Afjal Khan engineer ID badge"
          onPointerEnter={onPointerEnterHit}
          onClick={onPointerEnterHit}
        />
      )}
    </div>
  );
};
