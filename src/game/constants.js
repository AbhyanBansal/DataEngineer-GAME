export const SERVICES = [
  {
    id: 'kafka',
    name: 'Kafka',
    tooltip: 'Captures real-time events from operational systems.',
    iconType: 'kafka',
    color: '#E01F3E' // Confluent/Kafka Red
  },
  {
    id: 'lambda',
    name: 'Lambda Function',
    tooltip: 'Transforms incoming records before landing.',
    iconType: 'lambda',
    color: '#FF9900' // AWS Orange
  },
  {
    id: 's3',
    name: 'S3 Bucket',
    tooltip: 'Landing zone for raw insurance data.',
    iconType: 's3',
    color: '#569A31' // AWS Green
  },
  {
    id: 'glue',
    name: 'Glue Spark Job',
    tooltip: 'Processes and transforms raw data.',
    iconType: 'spark',
    color: '#E25A1C' // Apache Spark Orange
  },
  {
    id: 'iceberg',
    name: 'Iceberg Table',
    tooltip: 'Stores structured analytical datasets.',
    iconType: 'iceberg',
    color: '#00A3E0' // Iceberg Blue
  },
  {
    id: 'dbt',
    name: 'dbt',
    tooltip: 'Creates curated business-ready models.',
    iconType: 'dbt',
    color: '#FF6B6B' // dbt Coral
  },
  {
    id: 'snowflake',
    name: 'Snowflake Tables',
    tooltip: 'Stores governed analytical datasets.',
    iconType: 'snowflake',
    color: '#29B5E8' // Snowflake Blue
  },
  {
    id: 'secrets',
    name: 'Secrets Manager',
    tooltip: 'Provides secure access credentials.',
    iconType: 'secrets',
    color: '#DD344C' // AWS Red
  },
  {
    id: 'grafana',
    name: 'Grafana',
    tooltip: 'Monitors pipelines and business metrics.',
    iconType: 'grafana',
    color: '#F46800' // Grafana Orange
  }
];

export const PIPELINE_SLOTS = [
  {
    id: 'slot-1',
    expectedService: 'kafka',
    hint: 'Operational systems publish events to a streaming platform.',
    isFixed: false,
    x: 50,
    y: 150
  },
  {
    id: 'slot-2',
    expectedService: 'lambda',
    hint: 'Events are validated and lightly transformed.',
    isFixed: false,
    x: 50,
    y: 250
  },
  {
    id: 'slot-3',
    expectedService: 's3',
    hint: 'Processed events are landed in cloud object storage.',
    isFixed: false,
    x: 50,
    y: 350
  },
  {
    id: 'slot-4',
    expectedService: 'glue',
    hint: 'Spark reads raw datasets for transformation.',
    isFixed: false,
    x: 50,
    y: 450
  },
  {
    id: 'slot-5',
    expectedService: 'iceberg',
    hint: 'Curated datasets are written into Iceberg tables.',
    isFixed: false,
    x: 50,
    y: 550
  },
  {
    id: 'slot-6',
    expectedService: 'dbt',
    hint: 'Business transformations build trusted models.',
    isFixed: false,
    x: 50,
    y: 650
  },
  {
    id: 'slot-7',
    expectedService: 'snowflake',
    hint: 'Gold models are loaded into the analytical warehouse.',
    isFixed: false,
    x: 50,
    y: 750
  },
  {
    id: 'slot-8',
    expectedService: 'secrets',
    hint: 'Provides secure access credentials to Kafka, Glue, dbt, and Snowflake.',
    isFixed: false,
    x: 250,
    y: 450
  },
  {
    id: 'slot-9',
    expectedService: 'grafana',
    hint: 'Monitors pipelines and business metrics across services.',
    isFixed: false,
    x: 450,
    y: 450
  }
];

export const GAME_STATES = {
  PLAYING: 'PLAYING',
  VALIDATING: 'VALIDATING',
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED'
};
