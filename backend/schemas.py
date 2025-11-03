"""
Pydanticスキーマ定義（APIリクエスト/レスポンス用）
"""

from pydantic import BaseModel
from typing import List


class TeamBase(BaseModel):
    """チーム基本情報"""
    name: str
    rank: int
    played: int
    won: int
    drawn: int
    lost: int
    goals_for: int
    goals_against: int
    goal_difference: int
    points: int


class TeamResponse(TeamBase):
    """チームレスポンス（APIレスポンス用）"""
    id: int
    league_id: str
    gd: str  # フロントエンド互換性のため

    class Config:
        from_attributes = True

    @property
    def gd(self) -> str:
        """得失点差を文字列形式で返す"""
        if self.goal_difference > 0:
            return f"+{self.goal_difference}"
        return str(self.goal_difference)


class LeagueBase(BaseModel):
    """リーグ基本情報"""
    id: str
    name: str
    country: str
    flag: str


class LeagueResponse(LeagueBase):
    """リーグレスポンス"""
    season: str = "2024/25"

    class Config:
        from_attributes = True


class StandingsResponse(BaseModel):
    """順位表レスポンス"""
    title: str
    teams: List[TeamResponse]

    class Config:
        from_attributes = True
