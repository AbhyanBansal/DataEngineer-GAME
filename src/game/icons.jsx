import React from 'react';
import { 
  FaDatabase, 
  FaServer, 
  FaSnowflake, 
  FaKey, 
  FaCloud 
} from 'react-icons/fa';
import { 
  SiApachekafka, 
  SiApachespark,
  SiDbt,
  SiSnowflake,
  SiGrafana
} from 'react-icons/si';
import { GiIceberg } from 'react-icons/gi';

export const getIconForType = (type) => {
  switch (type) {
    case 'database': return <FaDatabase />;
    case 'kafka': return <SiApachekafka />;
    case 'lambda': return <FaServer />;
    case 's3': return <FaCloud />;
    case 'spark': return <SiApachespark />;
    case 'iceberg': return <GiIceberg />;
    case 'dbt': return <SiDbt />;
    case 'snowflake': return <SiSnowflake />;
    case 'secrets': return <FaKey />;
    case 'grafana': return <SiGrafana />;
    default: return <FaServer />;
  }
};
