import React, { useState } from 'react';
import { getIconForType } from './icons';

const DropSlot = ({ slot, service, onDrop, onRemove, isAnimating }) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    if (!service) {
      setIsDragOver(true);
      e.dataTransfer.dropEffect = 'move';
    }
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (!service) {
      const serviceId = e.dataTransfer.getData('serviceId');
      if (serviceId) {
        onDrop(slot.id, serviceId);
      }
    }
  };

  const isSuccessAnimation = isAnimating && service && service.id === slot.expectedService;
  const isErrorAnimation = isAnimating && service && service.id !== slot.expectedService;

  const placedStyle = service ? {
    '--placed-color': service.color,
  } : {};

  return (
    <div
      className={`drop-slot ${isDragOver ? 'drag-over' : ''} ${service ? 'filled' : ''} ${isSuccessAnimation ? 'success-glow' : ''} ${isErrorAnimation ? 'error-glow' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      title={slot.hint}
    >
      {!service ? (
        <div className="slot-hint">{slot.hint}</div>
      ) : (
        <div className="slot-placed-card" style={placedStyle}>
          <div className="service-icon" style={{ color: service.color }}>
            {getIconForType(service.iconType)}
          </div>
          <div className="service-name">
            {service.name}
          </div>
          {!isAnimating && (
            <button className="remove-btn" onClick={() => onRemove(slot.id)} title="Remove">
              &times;
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default DropSlot;
