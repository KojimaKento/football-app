import React from 'react';
import type { Team, LeagueType } from '../types';
import { relegationZones } from '../leagueData';
import './StandingsTable.css';

interface StandingsTableProps {
  title: string;
  teams: Team[];
  leagueType: LeagueType;
}

const StandingsTable: React.FC<StandingsTableProps> = ({ title, teams, leagueType }) => {
  const getRowClass = (rank: number): string => {
    // チャンピオンズリーグ出場権
    if (leagueType === 'premier' && rank <= 4) return 'champions-league';
    if (leagueType === 'laliga' && rank <= 4) return 'champions-league';
    if (leagueType === 'bundesliga' && rank <= 4) return 'champions-league';
    if (leagueType === 'seriea' && rank <= 4) return 'champions-league';
    if (leagueType === 'ligue1' && rank <= 3) return 'champions-league';
    
    // 降格圏
    if (relegationZones[leagueType].includes(rank)) return 'relegation';
    return '';
  };

  // チャンピオンズリーグ出場権の順位を取得
  const getChampionsLeaguePositions = (): string => {
    if (leagueType === 'ligue1') return '1-3位';
    return '1-4位';
  };

  return (
    <div className="standings-container">
      <div className="standings-header">
        <h2 className="standings-title">{title}</h2>
        <p className="standings-subtitle">最終更新: 2025年10月13日</p>
      </div>

      <table>
        <thead>
          <tr>
            <th>順位</th>
            <th>チーム名</th>
            <th style={{ textAlign: 'center' }}>試合</th>
            <th style={{ textAlign: 'center' }}>勝</th>
            <th style={{ textAlign: 'center' }}>分</th>
            <th style={{ textAlign: 'center' }}>負</th>
            <th style={{ textAlign: 'center' }}>得失差</th>
            <th style={{ textAlign: 'center' }}>勝点</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((team) => (
            <tr key={team.rank} className={getRowClass(team.rank)}>
              <td className="rank-cell">{team.rank}</td>
              <td className="team-cell">{team.name}</td>
              <td className="stat-cell">{team.played}</td>
              <td className="stat-cell">{team.won}</td>
              <td className="stat-cell">{team.drawn}</td>
              <td className="stat-cell">{team.lost}</td>
              <td className="stat-cell">{team.gd}</td>
              <td className="points-cell">{team.points}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="legend">
        <div className="legend-item">
          <div className="legend-box champions-league-box"></div>
          <span>チャンピオンズリーグ出場権 ({getChampionsLeaguePositions()})</span>
        </div>
        <div className="legend-item">
          <div className="legend-box relegation-box"></div>
          <span>降格圏 (18-20位)</span>
        </div>
      </div>
    </div>
  );
};

export default StandingsTable;
