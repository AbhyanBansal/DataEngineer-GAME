import React, { useMemo } from 'react';
import DropSlot from './DropSlot';
import { getIconForType } from './icons';

/* ── SVG Arrow Components ── */
const HorizontalArrow = ({ direction = 'right', isActive }) => {
  const isRight = direction === 'right';
  return (
    <div className={`dag-arrow-svg horizontal ${isActive ? 'active' : ''}`}>
      <svg width="60" height="30" viewBox="0 0 60 30">
        <line
          className="arrow-line"
          x1={isRight ? 0 : 60}
          y1="15"
          x2={isRight ? 48 : 12}
          y2="15"
        />
        <polygon
          className="arrow-head"
          points={isRight ? '48,9 60,15 48,21' : '12,9 0,15 12,21'}
        />
        {isActive && (
          <circle className="arrow-dot" r="3" cy="15">
            <animate
              attributeName="cx"
              from={isRight ? '0' : '60'}
              to={isRight ? '55' : '5'}
              dur="1s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.15;0.85;1"
              dur="1s"
              repeatCount="indefinite"
            />
          </circle>
        )}
      </svg>
    </div>
  );
};

const VerticalArrow = ({ isActive }) => (
  <div className={`dag-arrow-svg vertical ${isActive ? 'active' : ''}`}>
    <svg width="30" height="40" viewBox="0 0 30 40">
      <line className="arrow-line" x1="15" y1="0" x2="15" y2="30" />
      <polygon className="arrow-head" points="9,30 15,40 21,30" />
      {isActive && (
        <circle className="arrow-dot" r="3" cx="15">
          <animate
            attributeName="cy"
            from="0"
            to="36"
            dur="1s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.15;0.85;1"
            dur="1s"
            repeatCount="indefinite"
          />
        </circle>
      )}
    </svg>
  </div>
);

/* ── Floating Particles ── */
const FloatingParticles = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: 2 + Math.random() * 3,
      duration: 8 + Math.random() * 12,
      delay: Math.random() * 10,
      opacity: 0.15 + Math.random() * 0.25,
    }));
  }, []);

  return (
    <div className="canvas-particles">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            bottom: '-10px',
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

/* ── Main Canvas Component ── */
const PipelineCanvas = ({ slots, placedServices, onDrop, onRemove, gameState, SERVICES }) => {
  const getService = (slotId) => {
    const serviceId = placedServices[slotId];
    return serviceId ? SERVICES.find(s => s.id === serviceId) : null;
  };

  const isAnimating = gameState === 'VALIDATING' || gameState === 'SUCCESS' || gameState === 'FAILED';

  const getSlotData = (num) => {
    const slot = slots.find(s => s.id === `slot-${num}`);
    const service = getService(slot.id);
    const isCorrect = service && service.id === slot.expectedService;
    return { slot, service, isCorrect };
  };

  const s1 = getSlotData(1);
  const s2 = getSlotData(2);
  const s3 = getSlotData(3);
  const s4 = getSlotData(4);
  const s5 = getSlotData(5);
  const s6 = getSlotData(6);
  const s7 = getSlotData(7);
  const s8 = getSlotData(8);
  const s9 = getSlotData(9);

  return (
    <div className="canvas">
      <FloatingParticles />

      <div className="dag-wrapper">
        {/* ── Row 1: Data Source → Kafka → Lambda → S3  (left to right) ── */}
        <div className="dag-row">
          <div className="fixed-node">
            <div className="service-icon">{getIconForType('database')}</div>
            <div className="service-name">Data Source</div>
          </div>
          <HorizontalArrow direction="right" isActive={isAnimating} />
          <DropSlot slot={s1.slot} service={s1.service} onDrop={onDrop} onRemove={onRemove} isAnimating={isAnimating} />
          <HorizontalArrow direction="right" isActive={isAnimating && s1.isCorrect} />
          <DropSlot slot={s2.slot} service={s2.service} onDrop={onDrop} onRemove={onRemove} isAnimating={isAnimating} />
          <HorizontalArrow direction="right" isActive={isAnimating && s2.isCorrect} />
          <DropSlot slot={s3.slot} service={s3.service} onDrop={onDrop} onRemove={onRemove} isAnimating={isAnimating} />
        </div>

        {/* ── Down Arrow (far right, connecting row 1 → row 2) ── */}
        <div className="dag-row" style={{ justifyContent: 'flex-end', width: '100%' }}>
          <div style={{ width: '180px', display: 'flex', justifyContent: 'center' }}>
            <VerticalArrow isActive={isAnimating && s3.isCorrect} />
          </div>
        </div>

        {/* ── Row 2: Glue ← Iceberg ← dbt ← Snowflake  (right to left) ── */}
        <div className="dag-row">
          <DropSlot slot={s7.slot} service={s7.service} onDrop={onDrop} onRemove={onRemove} isAnimating={isAnimating} />
          <HorizontalArrow direction="left" isActive={isAnimating && s6.isCorrect} />
          <DropSlot slot={s6.slot} service={s6.service} onDrop={onDrop} onRemove={onRemove} isAnimating={isAnimating} />
          <HorizontalArrow direction="left" isActive={isAnimating && s5.isCorrect} />
          <DropSlot slot={s5.slot} service={s5.service} onDrop={onDrop} onRemove={onRemove} isAnimating={isAnimating} />
          <HorizontalArrow direction="left" isActive={isAnimating && s4.isCorrect} />
          <DropSlot slot={s4.slot} service={s4.service} onDrop={onDrop} onRemove={onRemove} isAnimating={isAnimating} />
        </div>

        {/* ── Supporting Services ── */}
        <div className="dag-sidecars">
          <div className="sidecars-title">Supporting Services</div>
          <div className="sidecars-flex">
            <DropSlot slot={s8.slot} service={s8.service} onDrop={onDrop} onRemove={onRemove} isAnimating={isAnimating} />
            <DropSlot slot={s9.slot} service={s9.service} onDrop={onDrop} onRemove={onRemove} isAnimating={isAnimating} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PipelineCanvas;
