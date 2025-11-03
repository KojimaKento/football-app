export interface Team {
  rank: number;
  name: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gd: string;
  points: number;
}

export interface LeagueData {
  title: string;
  teams: Team[];
}

export type LeagueType = 'premier' | 'laliga' | 'bundesliga' | 'seriea' | 'ligue1';
