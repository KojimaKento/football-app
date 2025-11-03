import type { LeagueData, LeagueType } from './types';

export const leagueData: Record<LeagueType, LeagueData> = {
  premier: {
    title: 'プレミアリーグ 2024/25',
    teams: [
      { rank: 1, name: 'マンチェスター・シティ', played: 10, won: 8, drawn: 1, lost: 1, gd: '+20', points: 25 },
      { rank: 2, name: 'アーセナル', played: 10, won: 7, drawn: 2, lost: 1, gd: '+14', points: 23 },
      { rank: 3, name: 'リヴァプール', played: 10, won: 7, drawn: 1, lost: 2, gd: '+11', points: 22 },
      { rank: 4, name: 'トッテナム', played: 10, won: 6, drawn: 2, lost: 2, gd: '+8', points: 20 },
      { rank: 5, name: 'チェルシー', played: 10, won: 5, drawn: 3, lost: 2, gd: '+5', points: 18 },
      { rank: 6, name: 'マンチェスター・ユナイテッド', played: 10, won: 5, drawn: 2, lost: 3, gd: '+3', points: 17 },
      { rank: 7, name: 'ニューカッスル', played: 10, won: 5, drawn: 2, lost: 3, gd: '+2', points: 17 },
      { rank: 8, name: 'ブライトン', played: 10, won: 4, drawn: 4, lost: 2, gd: '+1', points: 16 },
      { rank: 9, name: 'アストン・ヴィラ', played: 10, won: 4, drawn: 3, lost: 3, gd: '0', points: 15 },
      { rank: 10, name: 'ウェストハム', played: 10, won: 4, drawn: 2, lost: 4, gd: '-1', points: 14 },
      { rank: 11, name: 'ブレントフォード', played: 10, won: 3, drawn: 4, lost: 3, gd: '0', points: 13 },
      { rank: 12, name: 'フラム', played: 10, won: 3, drawn: 3, lost: 4, gd: '-2', points: 12 },
      { rank: 13, name: 'クリスタル・パレス', played: 10, won: 3, drawn: 3, lost: 4, gd: '-3', points: 12 },
      { rank: 14, name: 'ノッティンガム・フォレスト', played: 10, won: 3, drawn: 2, lost: 5, gd: '-4', points: 11 },
      { rank: 15, name: 'エヴァートン', played: 10, won: 2, drawn: 4, lost: 4, gd: '-5', points: 10 },
      { rank: 16, name: 'ウルヴァーハンプトン', played: 10, won: 2, drawn: 3, lost: 5, gd: '-7', points: 9 },
      { rank: 17, name: 'ボーンマス', played: 10, won: 2, drawn: 3, lost: 5, gd: '-8', points: 9 },
      { rank: 18, name: 'サウサンプトン', played: 10, won: 1, drawn: 3, lost: 6, gd: '-10', points: 6 },
      { rank: 19, name: 'レスター', played: 10, won: 1, drawn: 2, lost: 7, gd: '-12', points: 5 },
      { rank: 20, name: 'シェフィールド・ユナイテッド', played: 10, won: 0, drawn: 2, lost: 8, gd: '-15', points: 2 }
    ]
  },
  laliga: {
    title: 'ラ・リーガ 2024/25',
    teams: [
      { rank: 1, name: 'レアル・マドリード', played: 10, won: 8, drawn: 1, lost: 1, gd: '+18', points: 25 },
      { rank: 2, name: 'FCバルセロナ', played: 10, won: 7, drawn: 2, lost: 1, gd: '+16', points: 23 },
      { rank: 3, name: 'アトレティコ・マドリード', played: 10, won: 7, drawn: 1, lost: 2, gd: '+12', points: 22 },
      { rank: 4, name: 'ジローナ', played: 10, won: 6, drawn: 2, lost: 2, gd: '+9', points: 20 },
      { rank: 5, name: 'レアル・ソシエダ', played: 10, won: 5, drawn: 3, lost: 2, gd: '+6', points: 18 },
      { rank: 6, name: 'ビジャレアル', played: 10, won: 5, drawn: 2, lost: 3, gd: '+4', points: 17 },
      { rank: 7, name: 'アスレティック・ビルバオ', played: 10, won: 4, drawn: 4, lost: 2, gd: '+3', points: 16 },
      { rank: 8, name: 'バレンシア', played: 10, won: 4, drawn: 3, lost: 3, gd: '+1', points: 15 },
      { rank: 9, name: 'レアル・ベティス', played: 10, won: 4, drawn: 3, lost: 3, gd: '0', points: 15 },
      { rank: 10, name: 'セビージャ', played: 10, won: 4, drawn: 2, lost: 4, gd: '-1', points: 14 },
      { rank: 11, name: 'オサスナ', played: 10, won: 3, drawn: 4, lost: 3, gd: '0', points: 13 },
      { rank: 12, name: 'ラージョ・バジェカーノ', played: 10, won: 3, drawn: 3, lost: 4, gd: '-2', points: 12 },
      { rank: 13, name: 'ヘタフェ', played: 10, won: 3, drawn: 3, lost: 4, gd: '-3', points: 12 },
      { rank: 14, name: 'マジョルカ', played: 10, won: 3, drawn: 2, lost: 5, gd: '-4', points: 11 },
      { rank: 15, name: 'セルタ・ビーゴ', played: 10, won: 2, drawn: 4, lost: 4, gd: '-5', points: 10 },
      { rank: 16, name: 'カディス', played: 10, won: 2, drawn: 3, lost: 5, gd: '-7', points: 9 },
      { rank: 17, name: 'アラベス', played: 10, won: 2, drawn: 3, lost: 5, gd: '-8', points: 9 },
      { rank: 18, name: 'ラス・パルマス', played: 10, won: 1, drawn: 4, lost: 5, gd: '-10', points: 7 },
      { rank: 19, name: 'グラナダ', played: 10, won: 1, drawn: 2, lost: 7, gd: '-13', points: 5 },
      { rank: 20, name: 'アルメリア', played: 10, won: 0, drawn: 3, lost: 7, gd: '-16', points: 3 }
    ]
  },
  bundesliga: {
    title: 'ブンデスリーガ 2024/25',
    teams: [
      { rank: 1, name: 'バイエルン・ミュンヘン', played: 10, won: 7, drawn: 2, lost: 1, gd: '+17', points: 23 },
      { rank: 2, name: 'バイヤー・レヴァークーゼン', played: 10, won: 7, drawn: 1, lost: 2, gd: '+14', points: 22 },
      { rank: 3, name: 'RBライプツィヒ', played: 10, won: 6, drawn: 3, lost: 1, gd: '+11', points: 21 },
      { rank: 4, name: 'ボルシア・ドルトムント', played: 10, won: 6, drawn: 2, lost: 2, gd: '+9', points: 20 },
      { rank: 5, name: 'VfBシュトゥットガルト', played: 10, won: 5, drawn: 3, lost: 2, gd: '+6', points: 18 },
      { rank: 6, name: 'アイントラハト・フランクフルト', played: 10, won: 5, drawn: 2, lost: 3, gd: '+4', points: 17 },
      { rank: 7, name: 'フライブルク', played: 10, won: 4, drawn: 4, lost: 2, gd: '+2', points: 16 },
      { rank: 8, name: 'ホッフェンハイム', played: 10, won: 4, drawn: 3, lost: 3, gd: '+1', points: 15 },
      { rank: 9, name: 'ヴォルフスブルク', played: 10, won: 4, drawn: 2, lost: 4, gd: '0', points: 14 },
      { rank: 10, name: 'ボルシアMG', played: 10, won: 3, drawn: 4, lost: 3, gd: '-1', points: 13 },
      { rank: 11, name: 'ウニオン・ベルリン', played: 10, won: 3, drawn: 3, lost: 4, gd: '-2', points: 12 },
      { rank: 12, name: 'ヴェルダー・ブレーメン', played: 10, won: 3, drawn: 3, lost: 4, gd: '-3', points: 12 },
      { rank: 13, name: 'マインツ', played: 10, won: 3, drawn: 2, lost: 5, gd: '-5', points: 11 },
      { rank: 14, name: 'アウクスブルク', played: 10, won: 2, drawn: 4, lost: 4, gd: '-6', points: 10 },
      { rank: 15, name: 'ヘルタ・ベルリン', played: 10, won: 2, drawn: 3, lost: 5, gd: '-8', points: 9 },
      { rank: 16, name: 'VfLボーフム', played: 10, won: 2, drawn: 2, lost: 6, gd: '-10', points: 8 },
      { rank: 17, name: 'ハイデンハイム', played: 10, won: 1, drawn: 3, lost: 6, gd: '-12', points: 6 },
      { rank: 18, name: 'ダルムシュタット', played: 10, won: 0, drawn: 3, lost: 7, gd: '-15', points: 3 }
    ]
  },
  seriea: {
    title: 'セリエA 2024/25',
    teams: [
      { rank: 1, name: 'インテル・ミラノ', played: 10, won: 8, drawn: 1, lost: 1, gd: '+19', points: 25 },
      { rank: 2, name: 'ACミラン', played: 10, won: 7, drawn: 2, lost: 1, gd: '+15', points: 23 },
      { rank: 3, name: 'ユヴェントス', played: 10, won: 6, drawn: 3, lost: 1, gd: '+12', points: 21 },
      { rank: 4, name: 'ナポリ', played: 10, won: 6, drawn: 2, lost: 2, gd: '+10', points: 20 },
      { rank: 5, name: 'ローマ', played: 10, won: 5, drawn: 3, lost: 2, gd: '+7', points: 18 },
      { rank: 6, name: 'ラツィオ', played: 10, won: 5, drawn: 2, lost: 3, gd: '+5', points: 17 },
      { rank: 7, name: 'アタランタ', played: 10, won: 4, drawn: 4, lost: 2, gd: '+3', points: 16 },
      { rank: 8, name: 'フィオレンティーナ', played: 10, won: 4, drawn: 3, lost: 3, gd: '+2', points: 15 },
      { rank: 9, name: 'ボローニャ', played: 10, won: 4, drawn: 2, lost: 4, gd: '0', points: 14 },
      { rank: 10, name: 'トリノ', played: 10, won: 3, drawn: 4, lost: 3, gd: '-1', points: 13 },
      { rank: 11, name: 'ウディネーゼ', played: 10, won: 3, drawn: 3, lost: 4, gd: '-2', points: 12 },
      { rank: 12, name: 'モンツァ', played: 10, won: 3, drawn: 3, lost: 4, gd: '-3', points: 12 },
      { rank: 13, name: 'サッスオーロ', played: 10, won: 3, drawn: 2, lost: 5, gd: '-4', points: 11 },
      { rank: 14, name: 'エンポリ', played: 10, won: 2, drawn: 4, lost: 4, gd: '-5', points: 10 },
      { rank: 15, name: 'ヴェローナ', played: 10, won: 2, drawn: 3, lost: 5, gd: '-7', points: 9 },
      { rank: 16, name: 'レッチェ', played: 10, won: 2, drawn: 3, lost: 5, gd: '-8', points: 9 },
      { rank: 17, name: 'カリアリ', played: 10, won: 2, drawn: 2, lost: 6, gd: '-10', points: 8 },
      { rank: 18, name: 'ジェノア', played: 10, won: 1, drawn: 4, lost: 5, gd: '-11', points: 7 },
      { rank: 19, name: 'サレルニターナ', played: 10, won: 1, drawn: 2, lost: 7, gd: '-14', points: 5 },
      { rank: 20, name: 'フロジノーネ', played: 10, won: 0, drawn: 3, lost: 7, gd: '-17', points: 3 }
    ]
  },
  ligue1: {
    title: 'リーグ・アン 2024/25',
    teams: [
      { rank: 1, name: 'パリ・サンジェルマン', played: 10, won: 8, drawn: 1, lost: 1, gd: '+21', points: 25 },
      { rank: 2, name: 'ASモナコ', played: 10, won: 7, drawn: 2, lost: 1, gd: '+16', points: 23 },
      { rank: 3, name: 'オリンピック・マルセイユ', played: 10, won: 6, drawn: 3, lost: 1, gd: '+13', points: 21 },
      { rank: 4, name: 'リール', played: 10, won: 6, drawn: 2, lost: 2, gd: '+10', points: 20 },
      { rank: 5, name: 'オリンピック・リヨン', played: 10, won: 5, drawn: 3, lost: 2, gd: '+7', points: 18 },
      { rank: 6, name: 'RCランス', played: 10, won: 5, drawn: 2, lost: 3, gd: '+5', points: 17 },
      { rank: 7, name: 'スタッド・レンヌ', played: 10, won: 4, drawn: 4, lost: 2, gd: '+3', points: 16 },
      { rank: 8, name: 'ニース', played: 10, won: 4, drawn: 3, lost: 3, gd: '+2', points: 15 },
      { rank: 9, name: 'RCストラスブール', played: 10, won: 4, drawn: 2, lost: 4, gd: '0', points: 14 },
      { rank: 10, name: 'モンペリエ', played: 10, won: 3, drawn: 4, lost: 3, gd: '-1', points: 13 },
      { rank: 11, name: 'ル・アーヴル', played: 10, won: 3, drawn: 3, lost: 4, gd: '-2', points: 12 },
      { rank: 12, name: 'トゥールーズ', played: 10, won: 3, drawn: 3, lost: 4, gd: '-3', points: 12 },
      { rank: 13, name: 'スタッド・ブレスト', played: 10, won: 3, drawn: 2, lost: 5, gd: '-4', points: 11 },
      { rank: 14, name: 'ナント', played: 10, won: 2, drawn: 4, lost: 4, gd: '-6', points: 10 },
      { rank: 15, name: 'クレルモン', played: 10, won: 2, drawn: 3, lost: 5, gd: '-8', points: 9 },
      { rank: 16, name: 'ロリアン', played: 10, won: 2, drawn: 3, lost: 5, gd: '-9', points: 9 },
      { rank: 17, name: 'メス', played: 10, won: 2, drawn: 2, lost: 6, gd: '-11', points: 8 },
      { rank: 18, name: 'AJオセール', played: 10, won: 1, drawn: 3, lost: 6, gd: '-13', points: 6 }
    ]
  }
};

export const relegationZones: Record<LeagueType, number[]> = {
  premier: [18, 19, 20],
  laliga: [18, 19, 20],
  bundesliga: [16, 17, 18],
  seriea: [18, 19, 20],
  ligue1: [17, 18]
};
