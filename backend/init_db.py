"""
データベース初期化スクリプト
テーブルの作成とサンプルデータの投入を行う
"""

from database import engine, SessionLocal, Base
from models import League, Team
import sys


def init_database():
    """データベースとテーブルを初期化"""
    print("データベースを初期化中...")
    
    # テーブルの作成
    Base.metadata.create_all(bind=engine)
    print("✓ テーブルを作成しました")
    
    # セッションの作成
    db = SessionLocal()
    
    try:
        # 既存データの確認
        existing_leagues = db.query(League).count()
        if existing_leagues > 0:
            print("✓ データベースは既に初期化されています")
            return
        
        # リーグデータの投入
        print("リーグデータを投入中...")
        leagues = [
            League(id="premier", name="プレミアリーグ 2024/25", country="イングランド", flag="🏴"),
            League(id="laliga", name="ラ・リーガ 2024/25", country="スペイン", flag="🇪🇸"),
            League(id="bundesliga", name="ブンデスリーガ 2024/25", country="ドイツ", flag="🇩🇪"),
            League(id="seriea", name="セリエA 2024/25", country="イタリア", flag="🇮🇹"),
            League(id="ligue1", name="リーグ・アン 2024/25", country="フランス", flag="🇫🇷"),
        ]
        db.add_all(leagues)
        db.commit()
        print("✓ リーグデータを投入しました")
        
        # チームデータの投入
        print("チームデータを投入中...")
        teams = [
            # プレミアリーグ
            Team(league_id="premier", rank=1, name="マンチェスター・シティ", played=10, won=8, drawn=1, lost=1, 
                 goals_for=30, goals_against=10, goal_difference=20, points=25),
            Team(league_id="premier", rank=2, name="アーセナル", played=10, won=7, drawn=2, lost=1,
                 goals_for=24, goals_against=10, goal_difference=14, points=23),
            Team(league_id="premier", rank=3, name="リヴァプール", played=10, won=7, drawn=1, lost=2,
                 goals_for=23, goals_against=12, goal_difference=11, points=22),
            Team(league_id="premier", rank=4, name="トッテナム", played=10, won=6, drawn=2, lost=2,
                 goals_for=20, goals_against=12, goal_difference=8, points=20),
            Team(league_id="premier", rank=5, name="チェルシー", played=10, won=5, drawn=3, lost=2,
                 goals_for=18, goals_against=13, goal_difference=5, points=18),
            Team(league_id="premier", rank=6, name="マンチェスター・ユナイテッド", played=10, won=5, drawn=2, lost=3,
                 goals_for=16, goals_against=13, goal_difference=3, points=17),
            Team(league_id="premier", rank=7, name="ニューカッスル", played=10, won=5, drawn=2, lost=3,
                 goals_for=17, goals_against=15, goal_difference=2, points=17),
            Team(league_id="premier", rank=8, name="ブライトン", played=10, won=4, drawn=4, lost=2,
                 goals_for=15, goals_against=14, goal_difference=1, points=16),
            Team(league_id="premier", rank=9, name="アストン・ヴィラ", played=10, won=4, drawn=3, lost=3,
                 goals_for=14, goals_against=14, goal_difference=0, points=15),
            Team(league_id="premier", rank=10, name="ウェストハム", played=10, won=4, drawn=2, lost=4,
                 goals_for=13, goals_against=14, goal_difference=-1, points=14),
            Team(league_id="premier", rank=11, name="ブレントフォード", played=10, won=3, drawn=4, lost=3,
                 goals_for=13, goals_against=13, goal_difference=0, points=13),
            Team(league_id="premier", rank=12, name="フラム", played=10, won=3, drawn=3, lost=4,
                 goals_for=12, goals_against=14, goal_difference=-2, points=12),
            Team(league_id="premier", rank=13, name="クリスタル・パレス", played=10, won=3, drawn=3, lost=4,
                 goals_for=11, goals_against=14, goal_difference=-3, points=12),
            Team(league_id="premier", rank=14, name="ノッティンガム・フォレスト", played=10, won=3, drawn=2, lost=5,
                 goals_for=10, goals_against=14, goal_difference=-4, points=11),
            Team(league_id="premier", rank=15, name="エヴァートン", played=10, won=2, drawn=4, lost=4,
                 goals_for=9, goals_against=14, goal_difference=-5, points=10),
            Team(league_id="premier", rank=16, name="ウルヴァーハンプトン", played=10, won=2, drawn=3, lost=5,
                 goals_for=8, goals_against=15, goal_difference=-7, points=9),
            Team(league_id="premier", rank=17, name="ボーンマス", played=10, won=2, drawn=3, lost=5,
                 goals_for=7, goals_against=15, goal_difference=-8, points=9),
            Team(league_id="premier", rank=18, name="サウサンプトン", played=10, won=1, drawn=3, lost=6,
                 goals_for=6, goals_against=16, goal_difference=-10, points=6),
            Team(league_id="premier", rank=19, name="レスター", played=10, won=1, drawn=2, lost=7,
                 goals_for=5, goals_against=17, goal_difference=-12, points=5),
            Team(league_id="premier", rank=20, name="シェフィールド・ユナイテッド", played=10, won=0, drawn=2, lost=8,
                 goals_for=4, goals_against=19, goal_difference=-15, points=2),
            
            # ラ・リーガ（簡略版 - 上位5チームのみ）
            Team(league_id="laliga", rank=1, name="レアル・マドリード", played=10, won=8, drawn=1, lost=1,
                 goals_for=28, goals_against=10, goal_difference=18, points=25),
            Team(league_id="laliga", rank=2, name="FCバルセロナ", played=10, won=7, drawn=2, lost=1,
                 goals_for=26, goals_against=10, goal_difference=16, points=23),
            Team(league_id="laliga", rank=3, name="アトレティコ・マドリード", played=10, won=7, drawn=1, lost=2,
                 goals_for=22, goals_against=10, goal_difference=12, points=22),
            Team(league_id="laliga", rank=4, name="ジローナ", played=10, won=6, drawn=2, lost=2,
                 goals_for=19, goals_against=10, goal_difference=9, points=20),
            Team(league_id="laliga", rank=5, name="レアル・ソシエダ", played=10, won=5, drawn=3, lost=2,
                 goals_for=16, goals_against=10, goal_difference=6, points=18),
            
            # ブンデスリーガ（簡略版 - 上位5チームのみ）
            Team(league_id="bundesliga", rank=1, name="バイエルン・ミュンヘン", played=10, won=7, drawn=2, lost=1,
                 goals_for=27, goals_against=10, goal_difference=17, points=23),
            Team(league_id="bundesliga", rank=2, name="バイヤー・レヴァークーゼン", played=10, won=7, drawn=1, lost=2,
                 goals_for=24, goals_against=10, goal_difference=14, points=22),
            Team(league_id="bundesliga", rank=3, name="RBライプツィヒ", played=10, won=6, drawn=3, lost=1,
                 goals_for=21, goals_against=10, goal_difference=11, points=21),
            Team(league_id="bundesliga", rank=4, name="ボルシア・ドルトムント", played=10, won=6, drawn=2, lost=2,
                 goals_for=19, goals_against=10, goal_difference=9, points=20),
            Team(league_id="bundesliga", rank=5, name="VfBシュトゥットガルト", played=10, won=5, drawn=3, lost=2,
                 goals_for=16, goals_against=10, goal_difference=6, points=18),
            
            # セリエA（簡略版 - 上位5チームのみ）
            Team(league_id="seriea", rank=1, name="インテル・ミラノ", played=10, won=8, drawn=1, lost=1,
                 goals_for=29, goals_against=10, goal_difference=19, points=25),
            Team(league_id="seriea", rank=2, name="ACミラン", played=10, won=7, drawn=2, lost=1,
                 goals_for=25, goals_against=10, goal_difference=15, points=23),
            Team(league_id="seriea", rank=3, name="ユヴェントス", played=10, won=6, drawn=3, lost=1,
                 goals_for=22, goals_against=10, goal_difference=12, points=21),
            Team(league_id="seriea", rank=4, name="ナポリ", played=10, won=6, drawn=2, lost=2,
                 goals_for=20, goals_against=10, goal_difference=10, points=20),
            Team(league_id="seriea", rank=5, name="ローマ", played=10, won=5, drawn=3, lost=2,
                 goals_for=17, goals_against=10, goal_difference=7, points=18),
            
            # リーグ・アン（簡略版 - 上位5チームのみ）
            Team(league_id="ligue1", rank=1, name="パリ・サンジェルマン", played=10, won=8, drawn=1, lost=1,
                 goals_for=31, goals_against=10, goal_difference=21, points=25),
            Team(league_id="ligue1", rank=2, name="ASモナコ", played=10, won=7, drawn=2, lost=1,
                 goals_for=26, goals_against=10, goal_difference=16, points=23),
            Team(league_id="ligue1", rank=3, name="オリンピック・マルセイユ", played=10, won=6, drawn=3, lost=1,
                 goals_for=23, goals_against=10, goal_difference=13, points=21),
            Team(league_id="ligue1", rank=4, name="リール", played=10, won=6, drawn=2, lost=2,
                 goals_for=20, goals_against=10, goal_difference=10, points=20),
            Team(league_id="ligue1", rank=5, name="オリンピック・リヨン", played=10, won=5, drawn=3, lost=2,
                 goals_for=17, goals_against=10, goal_difference=7, points=18),
        ]
        
        db.add_all(teams)
        db.commit()
        print(f"✓ {len(teams)}チームのデータを投入しました")
        
        print("✓ データベースの初期化が完了しました！")
        
    except Exception as e:
        print(f"✗ エラーが発生しました: {e}")
        db.rollback()
        sys.exit(1)
    finally:
        db.close()


if __name__ == "__main__":
    init_database()
