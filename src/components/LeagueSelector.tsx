import React from 'react';
import type { LeagueType } from '../types';
import './LeagueSelector.css';

interface LeagueSelectorProps {
  currentLeague: LeagueType;
  onLeagueChange: (league: LeagueType) => void;
}

const leagues = [
  { id: 'premier' as LeagueType, label: '🏴 プレミアリーグ' },
  { id: 'laliga' as LeagueType, label: '🇪🇸 ラ・リーガ' },
  { id: 'bundesliga' as LeagueType, label: '🇩🇪 ブンデスリーガ' },
  { id: 'seriea' as LeagueType, label: '🇮🇹 セリエA' },
  { id: 'ligue1' as LeagueType, label: '🇫🇷 リーグ・アン' }
];

const LeagueSelector: React.FC<LeagueSelectorProps> = ({ currentLeague, onLeagueChange }) => {
  return (
    <div className="league-selector">
      {leagues.map((league) => (
        <button
          key={league.id}
          className={`league-btn ${currentLeague === league.id ? 'active' : ''}`}
          onClick={() => onLeagueChange(league.id)}
        >
          {league.label}
        </button>
      ))}
    </div>
  );
};

export default LeagueSelector;
