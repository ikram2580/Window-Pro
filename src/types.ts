export type SizeType = 'BIG' | 'SMALL';
export type ColorType = 'RED' | 'GREEN' | 'VIOLET';
export type TabType = 'HOME' | 'HISTORY' | 'GAME' | 'SERVERS' | 'PROFILE';
export type MarketMode = '30S';

export interface Prediction {
  displayTarget: 'SIZE' | 'COLOR' | 'BOTH';
  size: SizeType;
  color: ColorType;
  numbers: number[];
  confidence: number;
  trend: string;
  isSureShot?: boolean;
  isRecovery?: boolean;
  multiplier?: number;
}

export interface HistoryRecord {
  period: string;
  size: string;
  color: string;
  number: number;
}

export interface AIHistoryRecord {
  period: string;
  market: '30S';
  prediction: Prediction;
  actualSize?: string;
  actualColor?: string;
  actualNumber?: number;
  isSizeWin?: boolean;
  isColorWin?: boolean;
  isNumberWin?: boolean;
  isWin?: boolean;
  profit?: number;
  status: 'PENDING' | 'RESOLVED';
}

export const isRecordWin = (record: AIHistoryRecord): boolean => {
  if (typeof record.isWin === 'boolean') return record.isWin;
  return Boolean(record.isSizeWin || record.isNumberWin);
};
