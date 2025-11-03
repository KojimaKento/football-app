"""
FastAPI Football Standings API with PostgreSQL

PostgreSQLを使用したサッカー順位表のバックエンドAPI
"""

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from models import League, Team
from schemas import LeagueResponse, StandingsResponse, TeamResponse

# FastAPIアプリケーションの初期化
app = FastAPI(
    title="Football Standings API",
    description="サッカー順位表を提供するREST API（PostgreSQL版）",
    version="2.0.0"
)

# CORS設定（フロントエンドからのアクセスを許可）
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 本番環境では特定のドメインに制限すること
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    """ルートエンドポイント"""
    return {
        "message": "Football Standings API with PostgreSQL",
        "docs": "/docs",
        "version": "2.0.0",
        "database": "PostgreSQL"
    }


@app.get("/api/leagues", response_model=List[LeagueResponse])
async def get_leagues(db: Session = Depends(get_db)):
    """
    全リーグの一覧を取得
    
    Returns:
        List[LeagueResponse]: リーグ情報のリスト
    """
    leagues = db.query(League).all()
    return leagues


@app.get("/api/leagues/{league_id}/standings", response_model=StandingsResponse)
async def get_league_standings(league_id: str, db: Session = Depends(get_db)):
    """
    指定されたリーグの順位表を取得
    
    Args:
        league_id: リーグID (premier, laliga, bundesliga, seriea, ligue1)
        db: データベースセッション
    
    Returns:
        StandingsResponse: リーグの順位表
    
    Raises:
        HTTPException: リーグが見つからない場合
    """
    # リーグの存在確認
    league = db.query(League).filter(League.id == league_id).first()
    if not league:
        raise HTTPException(status_code=404, detail="League not found")
    
    # チームを順位順で取得
    teams = db.query(Team).filter(
        Team.league_id == league_id
    ).order_by(Team.rank).all()
    
    # レスポンスの作成
    team_responses = []
    for team in teams:
        team_dict = {
            "id": team.id,
            "name": team.name,
            "league_id": team.league_id,
            "rank": team.rank,
            "played": team.played,
            "won": team.won,
            "drawn": team.drawn,
            "lost": team.lost,
            "goals_for": team.goals_for,
            "goals_against": team.goals_against,
            "goal_difference": team.goal_difference,
            "points": team.points,
            "gd": f"+{team.goal_difference}" if team.goal_difference > 0 else str(team.goal_difference)
        }
        team_responses.append(team_dict)
    
    return {
        "title": league.name,
        "teams": team_responses
    }


@app.get("/api/teams/{team_id}")
async def get_team(team_id: int, db: Session = Depends(get_db)):
    """
    チームの詳細情報を取得
    
    Args:
        team_id: チームID
        db: データベースセッション
    
    Returns:
        dict: チーム情報
    
    Raises:
        HTTPException: チームが見つからない場合
    """
    team = db.query(Team).filter(Team.id == team_id).first()
    if not team:
        raise HTTPException(status_code=404, detail="Team not found")
    
    return {
        "id": team.id,
        "name": team.name,
        "league_id": team.league_id,
        "rank": team.rank,
        "played": team.played,
        "won": team.won,
        "drawn": team.drawn,
        "lost": team.lost,
        "goals_for": team.goals_for,
        "goals_against": team.goals_against,
        "goal_difference": team.goal_difference,
        "points": team.points
    }


@app.get("/health")
async def health_check(db: Session = Depends(get_db)):
    """
    ヘルスチェックエンドポイント
    データベース接続も確認
    """
    try:
        # データベース接続確認
        db.execute("SELECT 1")
        return {
            "status": "healthy",
            "database": "connected"
        }
    except Exception as e:
        return {
            "status": "unhealthy",
            "database": "disconnected",
            "error": str(e)
        }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)

