"""
データベースモデル定義
"""

from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from database import Base


class League(Base):
    """リーグテーブル"""
    __tablename__ = "leagues"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    country = Column(String, nullable=False)
    flag = Column(String, nullable=False)
    season = Column(String, default="2024/25")

    # リレーション
    teams = relationship("Team", back_populates="league")


class Team(Base):
    """チームテーブル"""
    __tablename__ = "teams"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String, nullable=False, index=True)
    league_id = Column(String, ForeignKey("leagues.id"), nullable=False)
    rank = Column(Integer, nullable=False)
    played = Column(Integer, default=0)
    won = Column(Integer, default=0)
    drawn = Column(Integer, default=0)
    lost = Column(Integer, default=0)
    goals_for = Column(Integer, default=0)
    goals_against = Column(Integer, default=0)
    goal_difference = Column(Integer, default=0)
    points = Column(Integer, default=0)

    # リレーション
    league = relationship("League", back_populates="teams")
