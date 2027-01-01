export function LockshieldBrandPanel() {
  return (
    <div className="lockshield-brand">
      <div className="lockshield-wordmark">
        <span className="lockshield-symbol" aria-hidden="true">
          <i />
          <b />
        </span>
        ARTEX
        <span className="lockshield-divider" />
        <span className="lockshield-edition">
          LOCKSHIELD
          <br />
          EDITION
        </span>
      </div>
      <div className="lockshield-scene" aria-hidden="true">
        <div className="lockshield-orb lockshield-orb-outer" />
        <div className="lockshield-orb lockshield-orb-middle" />
        <div className="lockshield-orb lockshield-orb-inner" />
        <div className="lockshield-scan" />
        <div className="lockshield-mark">
          <span />
          <i />
          <b />
        </div>
        <span className="lockshield-dot lockshield-dot-a" />
        <span className="lockshield-dot lockshield-dot-b" />
        <span className="lockshield-dot lockshield-dot-c" />
      </div>
      <div className="lockshield-caption">
        <div className="lockshield-title">
          AI security
          <br />
          <em>assessment.</em>
        </div>
      </div>
    </div>
  );
}
