// Vercel 서버 함수: /api/meal?from=20260301&to=20260331
// 나이스 인증키는 Vercel 환경변수 NEIS_KEY 에만 넣습니다. (코드·깃허브에 넣지 않기)
// 학교를 바꾸려면 환경변수 NEIS_ATPT(교육청 코드), NEIS_SCHUL(학교 코드)을 설정하세요.

const clean = s => s
  .replace(/\([\d.\s]+\)/g, '')   // (5.9.10) 같은 알레르기 번호
  .replace(/[\d.]+$/g, '')         // 끝에 붙은 알레르기 번호
  .replace(/[*#@]/g, '')
  .replace(/\s+/g, ' ')
  .trim();

module.exports = async (req, res) => {
  const { from, to } = req.query || {};
  if (!/^\d{8}$/.test(from || '') || !/^\d{8}$/.test(to || '') || from > to) {
    return res.status(400).json({ error: '날짜 형식은 YYYYMMDD 입니다.' });
  }
  const key = process.env.NEIS_KEY;
  if (!key) return res.status(500).json({ error: 'NEIS_KEY 환경변수가 없습니다.' });
  const ATPT = process.env.NEIS_ATPT || 'D10';
  const SCHUL = process.env.NEIS_SCHUL || '7251020';

  try {
    const rows = [];
    for (let p = 1; p <= 5; p++) {
      const url = 'https://open.neis.go.kr/hub/mealServiceDietInfo?' + new URLSearchParams({
        KEY: key, Type: 'json', pIndex: String(p), pSize: '1000',
        ATPT_OFCDC_SC_CODE: ATPT, SD_SCHUL_CODE: SCHUL,
        MLSV_FROM_YMD: from, MLSV_TO_YMD: to
      });
      const r = await fetch(url);
      const j = await r.json();
      if (!j.mealServiceDietInfo) {                    // 나이스가 보낸 결과 코드 그대로 전달
        const R = j.RESULT || {};
        if (R.CODE && R.CODE !== 'INFO-200') {
          return res.status(502).json({ error: `나이스 응답: ${R.CODE} ${R.MESSAGE || ''}`, code: R.CODE, atpt: ATPT, schul: SCHUL });
        }
        break;                                         // INFO-200 = 해당 기간 자료 없음
      }
      const total = j.mealServiceDietInfo[0].head[0].list_total_count;
      rows.push(...j.mealServiceDietInfo[1].row);
      if (rows.length >= total) break;
    }
    const meals = rows.map(r => ({
      date: r.MLSV_YMD,
      meal: r.MMEAL_SC_NM,
      count: Number(r.MLSV_FGR) || null,
      kcal: r.CAL_INFO,
      school: r.SCHUL_NM,
      dishes: String(r.DDISH_NM || '').split(/<br\s*\/?>/i).map(clean).filter(Boolean)
    }));
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json({ meals, atpt: ATPT, schul: SCHUL, keySet: true });
  } catch (e) {
    return res.status(502).json({ error: '나이스 서버에 연결하지 못했습니다.' });
  }
};
