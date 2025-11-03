import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import LeagueSelector from './components/LeagueSelector';
import StandingsTable from './components/StandingsTable';
import type { LeagueType, Team } from './types';
import { leagueData } from './leagueData';
import './App.css';

const App: React.FC = () => {
  const [currentLeague, setCurrentLeague] = useState<LeagueType>('premier');
  const [standings, setStandings] = useState<Team[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // バックエンドのベースURL（環境に応じて変更）
  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

  // バックエンドからデータを取得
  useEffect(() => {
    const fetchStandings = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(`${API_BASE_URL}/api/leagues/${currentLeague}/standings`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setStandings(data.teams);
      } catch (error) {
        console.error('Failed to fetch standings:', error);
        setError('データの取得に失敗しました。ローカルデータを表示します。');
        // エラー時はローカルデータを使用
        setStandings(leagueData[currentLeague].teams);
      } finally {
        setLoading(false);
      }
    };

    fetchStandings();
  }, [currentLeague, API_BASE_URL]);

  const handleLeagueChange = (league: LeagueType) => {
    setCurrentLeague(league);
  };

  const currentData = leagueData[currentLeague];

  return (
    <div className="app">
      <Header />
      <div className="main-content">
        <LeagueSelector 
          currentLeague={currentLeague} 
          onLeagueChange={handleLeagueChange} 
        />
        {error && (
          <div style={{ 
            padding: '10px', 
            marginBottom: '20px', 
            background: 'rgba(255, 165, 0, 0.1)', 
            border: '1px solid orange',
            borderRadius: '8px',
            color: 'orange'
          }}>
            ⚠️ {error}
          </div>
        )}
        {loading ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '40px', 
            fontSize: '1.2em' 
          }}>
            読み込み中...
          </div>
        ) : (
        <StandingsTable 
          title={currentData.title}
          teams={currentData.teams}
          leagueType={currentLeague}
        />)}
      </div>
    </div>
  );
};

export default App;
