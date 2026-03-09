export interface GoalWealthEnvironment {
  nodeEnv: string;
  appStage: string;
  awsRegion: string;
  apiPort: number;
  marketDataProvider?: string;
  newsProvider?: string;
  ocrProvider: string;
}

export const serviceRegistry = {
  web: "apps/web",
  api: "apps/api",
  agent: "services/agent",
  backtestWorker: "services/backtest-worker",
  domain: "packages/domain",
  financeCore: "packages/finance-core",
  infra: "infra/aws"
} as const;

export function loadEnvironment(source: NodeJS.ProcessEnv = process.env): GoalWealthEnvironment {
  return {
    nodeEnv: source.NODE_ENV ?? "development",
    appStage: source.APP_STAGE ?? "local",
    awsRegion: source.AWS_REGION ?? "ap-southeast-1",
    apiPort: Number(source.GOALWEALTH_API_PORT ?? 4000),
    marketDataProvider: source.MARKET_DATA_PROVIDER,
    newsProvider: source.NEWS_PROVIDER,
    ocrProvider: source.OCR_PROVIDER ?? "textract"
  };
}
