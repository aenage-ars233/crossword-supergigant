export type LevelType = 'crossword' | 'scanword';

export type CrosswordData = {
  subtype: 'crossword',
  mistakes?: number,
  timer?: {
    minutes: number,
    seconds: number,
  },
};

export type LevelData = CrosswordData;

export type Level = {
  id: number,
  type: LevelType,
  slogan: string,
  lossType?: 'mistakes' | 'timer',
  data: LevelData,
};
