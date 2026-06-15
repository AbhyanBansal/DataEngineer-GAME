import React from 'react';
import { getIconForType } from './icons';

const ToolboxItem = ({ service }) => {
  const handleDragStart = (e) => {
    e.dataTransfer.setData('serviceId', service.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const style = {
    '--service-color': service.color,
    borderLeft: `4px solid ${service.color}`
  };

  return (
    <div 
      className="service-card colorful-card"
      draggable="true"
      onDragStart={handleDragStart}
      title={service.tooltip}
      style={style}
    >
      <div className="service-icon" style={{ color: service.color }}>
        {getIconForType(service.iconType)}
      </div>
      <div className="service-name">
        {service.name}
      </div>
    </div>
  );
};

export default ToolboxItem;
