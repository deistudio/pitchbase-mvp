import React from 'react';
import { AdProduct } from './types';

const AD_IMAGES = {
  NEW: [
    'https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=800&auto=format&fit=crop'
  ],
  PROMO: [
    'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1607082349566-187342175e2f?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1607083206968-13611e3d76db?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1544145945-f904253d0c71?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop'
  ],
  SNS: [
    'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=800&auto=format&fit=crop'
  ],
  APP_PLATFORM: [
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1522199755839-a2bacb67c546?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=800&auto=format&fit=crop'
  ],
  DOOH_OFFLINE: [
    'https://images.unsplash.com/photo-1541535650810-10d26f5c2ab3?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1582139329536-e7284fece509?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=800&auto=format&fit=crop'
  ],
  ONLINE_CONTENT: [
    'https://images.unsplash.com/photo-1493612276216-ee3925520721?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=800&auto=format&fit=crop'
  ],
  ETC: [
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=800&auto=format&fit=crop'
  ]
};

const generateMockData = (): AdProduct[] => {
  const realCategories = ['SNS', 'APP_PLATFORM', 'ONLINE_CONTENT', 'DOOH_OFFLINE', 'ETC'] as const;
  
  const categoryDetails: Record<string, {
    companies: string[],
    titles: string[],
    tags: string[][],
    summaries: string[],
    descriptions: string[],
    reasons: string[],
    targets: string[],
    pricing: string[],
    creatives: string[]
  }> = {
    SNS: {
      companies: ['소셜링크', '인플루언서허브', '피드마스터', '바이럴팩토리', '커넥트소셜'],
      titles: ['인스타그램 릴스 대세감 형성 패키지', '유튜브 쇼츠 브랜디드 콘텐츠 시딩', '틱톡 인기 크리에이터 챌린지', '페이스북 정밀 타겟팅 뉴스피드', '트위터 실시간 트렌드 점유형'],
      tags: [['#바이럴', '#릴스전문'], ['#유튜브쇼츠', '#고노출'], ['#틱톡챌린지', '#MZ세대'], ['#페이스북', '#정밀타겟'], ['#트위터', '#실시간']],
      summaries: [
        '최신 트렌드 음악과 편집 기술로 브랜드의 대세감을 확실히 잡아줍니다.',
        '짧지만 강렬한 영상으로 유튜브 알고리즘을 타고 폭발적인 조회수를 기록합니다.',
        '누구나 따라 하기 쉬운 댄스와 챌린지로 브랜드 인지도를 확산시킵니다.',
        '관심사 기반의 정밀 타겟팅으로 실제 구매 전환을 이끌어내는 피드 광고입니다.',
        '지금 가장 핫한 키워드 옆에 브랜드를 위치시켜 실시간 화제성을 선점합니다.'
      ],
      descriptions: [
        '전문 영상 에디터가 브랜드 핏에 맞는 릴스를 제작하고, 메가 인플루언서들이 동시에 배포합니다.',
        '제품의 핵심 기능을 1분 내외로 임팩트 있게 전달하여 구매 욕구를 자극합니다.',
        '틱톡 공식 파트너사와 협업하여 챌린지 음원 제작부터 크리에이터 섭외까지 올인원으로 진행합니다.',
        '페이스북의 강력한 오디언스 데이터를 활용하여 잠재 고객의 뉴스피드에 자연스럽게 침투합니다.',
        '실시간 트렌드 섹션 최상단에 브랜드 해시태그를 노출하여 폭발적인 대화를 유도합니다.'
      ],
      reasons: ['릴스 조회수 보장형 상품 운영', '유튜브 알고리즘 최적화 태그 전략', '챌린지 참여자 수 업계 평균 상회', '구매 전환율(CVR) 최적화 노하우 보유', '실시간 이슈 대응 및 모니터링 지원'],
      targets: ['트렌드에 민감한 1020 유저', '영상 콘텐츠 소비가 많은 2030', '관심사 기반 커뮤니티 활동 유저', '모바일 쇼핑 및 앱 결제 유저', '실시간 정보 습득이 빠른 유저'],
      pricing: ['CPV 10원 ~', '영상 건당 500만원', '챌린지 패키지 3,000만원', 'CPC 500원 ~', '일일 고정가 1,500만원'],
      creatives: ['9:16 세로형 영상', '브랜디드 쇼츠 영상', '챌린지 가이드 및 음원', '카드뉴스 및 피드 이미지', '텍스트 및 해시태그 조합']
    },
    APP_PLATFORM: {
      companies: ['앱그로스', '플랫폼애드', '모바일커넥트', '스마트리치', '앱인사이트'],
      titles: ['당근마켓 지역 기반 로컬 광고', '배달의민족 메인 배너 노출형', '토스 행운퀴즈 참여형 캠페인', '무신사 브랜드 스냅 협업 광고', '오늘의집 유저 라이프스타일 타겟팅'],
      tags: [['#로컬마케팅', '#당근마켓'], ['#배달앱', '#고노출'], ['#금융앱', '#참여형'], ['#패션특화', '#무신사'], ['#리빙/인테리어', '#오늘의집']],
      summaries: [
        '우리 동네 이웃들에게만 집중적으로 브랜드를 알리는 가장 확실한 방법입니다.',
        '국내 1위 배달 앱 메인 화면에서 수천만 유저의 시선을 사로잡습니다.',
        '퀴즈를 풀며 브랜드 학습 효과와 리워드를 동시에 제공하는 고효율 캠페인입니다.',
        '패션 고관여 유저들에게 브랜드의 스타일을 자연스럽게 제안합니다.',
        '인테리어에 관심 있는 유저들의 취향에 딱 맞는 상품을 추천 노출합니다.'
      ],
      descriptions: [
        '동네 단위의 세밀한 타겟팅으로 오프라인 매장 방문 및 지역 서비스 이용을 극대화합니다.',
        '점심/저녁 피크 타임 집중 노출을 통해 즉각적인 주문 전환을 유도합니다.',
        '수백만 명의 동시 접속자에게 브랜드 메시지를 각인시키고 앱 유입을 유도합니다.',
        '무신사 스냅 크리에이터와 협업하여 브랜드 아이템을 활용한 코디를 제안합니다.',
        '유저의 장바구니 데이터와 검색 이력을 분석하여 구매 확률이 높은 시점에 노출합니다.'
      ],
      reasons: ['지역 기반 타겟팅 정확도 99%', '식사 시간대 집중 노출로 효율 극대화', '단시간 내 폭발적인 앱 유입 보장', '패션 카테고리 내 독보적인 영향력', '인테리어 고관여 유저 DB 보유'],
      targets: ['특정 지역 거주 및 활동 유저', '배달 서비스 자주 이용하는 1인 가구', '리워드 및 이벤트 참여도가 높은 유저', '패션 트렌드에 민감한 1030 유저', '홈 스타일링에 관심 있는 2040'],
      pricing: ['지역별 CPM 상이', '시간대별 차등 과금', '참여 건당 200원', '구좌당 협의', 'CPC 1,200원 ~'],
      creatives: ['로컬 피드 이미지', '메인 상단 배너', '퀴즈 문항 및 이미지', '브랜드 스냅 화보', '네이티브 추천 배너']
    },
    ONLINE_CONTENT: {
      companies: ['스토리텔러', '브랜디드랩', '콘텐츠팩토리', '미디어웍스', '아티클허브'],
      titles: ['유명 테크 유튜버 심층 리뷰 영상', '라이프스타일 매거진 브랜디드 아티클', '웹툰 PPL 및 캐릭터 콜라보레이션', '전문가 기고형 신뢰도 강화 콘텐츠', '팟캐스트 오디오 오프닝 광고'],
      tags: [['#심층리뷰', '#신뢰도'], ['#매거진', '#브랜디드'], ['#웹툰PPL', '#팬덤'], ['#전문가기고', '#권위'], ['#오디오광고', '#집중도']],
      summaries: [
        '전문가의 시각으로 제품의 가치를 깊이 있게 전달하여 구매 결정을 돕습니다.',
        '감각적인 사진과 글로 브랜드의 철학을 독자들에게 전달합니다.',
        '인기 웹툰 속 자연스러운 노출로 팬덤의 강력한 지지를 이끌어냅니다.',
        '분야별 전문가의 추천을 통해 브랜드의 전문성과 신뢰도를 확보합니다.',
        '청취자의 귀에 직접 전달되는 오디오 메시지로 높은 집중도를 자랑합니다.'
      ],
      descriptions: [
        '단순 협찬이 아닌, 실제 사용 경험을 바탕으로 한 진정성 있는 리뷰 영상을 제작합니다.',
        '온라인 매거진의 톤앤매너에 맞춰 브랜드 스토리를 한 편의 기사처럼 구성합니다.',
        '웹툰의 스토리 흐름을 방해하지 않으면서도 제품의 특징이 돋보이게 배치합니다.',
        '의사, 교수, 기술자 등 전문가의 기고문을 통해 제품의 기능적 우수성을 증명합니다.',
        '인기 팟캐스트 프로그램 시작 전, 진행자의 목소리로 브랜드 메시지를 전달합니다.'
      ],
      reasons: ['전문가 그룹의 검증된 리뷰 퀄리티', '브랜드 이미지 제고를 위한 고품격 아티클', '웹툰 팬덤의 높은 구매 전환율', '검색 결과 상단 노출 및 신뢰도 확보', '오디오 매체 특유의 높은 광고 상기도'],
      targets: ['제품 구매 전 정보를 찾는 신중한 소비자', '고품격 라이프스타일을 지향하는 유저', '특정 웹툰 및 캐릭터 팬덤 유저', '전문적인 정보를 신뢰하는 고관여 고객', '출퇴근길 오디오 콘텐츠 청취자'],
      pricing: ['영상 건당 2,000만원 ~', '아티클 건당 300만원', '회차별 협의', '원고료 포함 500만원', 'CPM 15,000원'],
      creatives: ['4K 고화질 영상', '고해상도 화보 및 텍스트', '웹툰 삽입용 일러스트', '전문가 기고문 및 사진', '고품질 오디오 파일']
    },
    DOOH_OFFLINE: {
      companies: ['시티비전', '어반미디어', '스트리트애드', '랜드마크비전', '아웃도어링크'],
      titles: ['강남역 사거리 초대형 LED 전광판', '코엑스몰 디지털 사이니지 패키지', '전국 주요 영화관 스크린 광고', '서울 지하철 2호선 차내 영상', '버스 외부 랩핑 및 정류장 쉘터'],
      tags: [['#강남역', '#랜드마크'], ['#코엑스', '#사이니지'], ['#영화관', '#몰입감'], ['#지하철광고', '#직장인'], ['#버스광고', '#이동수단']],
      summaries: [
        '대한민국에서 유동인구가 가장 많은 곳에서 압도적인 존재감을 드러냅니다.',
        '복합 문화 공간을 방문한 유저들에게 반복적으로 브랜드를 노출합니다.',
        '어두운 극장 안, 대형 스크린과 사운드로 관객을 압도하는 광고입니다.',
        '매일 출퇴근하는 직장인들의 시선이 머무는 곳에 브랜드를 위치시킵니다.',
        '도시 곳곳을 누비며 움직이는 광고판 역할을 하는 효율적인 매체입니다.'
      ],
      descriptions: [
        '가시성이 뛰어난 초대형 스크린으로 브랜드의 스케일을 보여주기에 최적입니다.',
        '쇼핑몰 내 주요 동선마다 배치된 스크린을 통해 구매 접점에서 브랜드를 노출합니다.',
        '영화 시작 전 집중도가 가장 높은 시점에 고화질 영상을 상영합니다.',
        '혼잡한 지하철 안에서 유일한 시각적 즐거움을 제공하며 브랜드 메시지를 전달합니다.',
        '버스 외부의 넓은 면적을 활용하여 보행자와 운전자 모두에게 브랜드를 알립니다.'
      ],
      reasons: ['일일 유동인구 100만 명 이상 보장', '구매 접점에서의 반복 노출 효과', '대형 스크린을 통한 압도적 몰입감', '직장인 타겟 반복 노출 및 각인 효과', '광범위한 지역 커버리지 및 이동성'],
      targets: ['강남 일대 유동인구 및 직장인', '쇼핑몰 방문객 및 가족 단위 고객', '영화 관람을 즐기는 문화 소비층', '지하철을 이용하는 대중교통 이용객', '도심 곳곳의 보행자 및 운전자'],
      pricing: ['구좌당 3,000만원 /월', '패키지 1,500만원 /주', 'CPM 20,000원', '차량당 150만원', '정류장당 200만원'],
      creatives: ['고해상도 LED 영상', '세로형 사이니지 영상', '영화관 전용 와이드 영상', '지하철 규격 영상', '버스 랩핑 디자인']
    },
    ETC: {
      companies: ['글로벌커넥트', '어필리에이트프로', '커머스링크', '테크애드', '올인원미디어'],
      titles: ['쿠팡 어필리에이트 성과형 광고', '해외 직구족 대상 글로벌 타겟팅', '라이브 커머스 쇼호스트 매칭 패키지', '금융권 VIP 대상 DM 및 뉴스레터', '골프장 클럽하우스 프리미엄 노출'],
      tags: [['#성과형', '#어필리에이트'], ['#글로벌', '#직구족'], ['#라이브커머스', '#쇼호스트'], ['#VIP마케팅', '#금융권'], ['#골프장', '#프리미엄']],
      summaries: [
        '실제 판매가 일어난 건에 대해서만 비용을 지불하는 합리적인 광고입니다.',
        '전 세계 잠재 고객들에게 브랜드와 제품을 알리는 글로벌 마케팅입니다.',
        '전문 쇼호스트와 함께 실시간 소통하며 제품을 완판시키는 라이브 방송입니다.',
        '금융권 고자산가 고객들에게 직접 전달되는 타겟팅 뉴스레터입니다.',
        '프리미엄 골프장 내 주요 동선에 브랜드를 노출하여 품격을 높입니다.'
      ],
      descriptions: [
        '수만 명의 파트너 매체와 연계하여 광범위한 판매 채널을 확보합니다.',
        '구글, 페이스북 등 글로벌 매체를 활용하여 국가별 최적화 광고를 집행합니다.',
        '방송 기획부터 쇼호스트 섭외, 송출, 사후 리포트까지 전 과정을 지원합니다.',
        '금융사와의 제휴를 통해 검증된 VIP 고객들에게 브랜드 메시지를 전달합니다.',
        '클럽하우스 로비, 카트 대기 구역 등 시선이 머무는 곳에 고급스러운 광고를 배치합니다.'
      ],
      reasons: ['리스크 없는 100% 성과 기반 과금', '글로벌 시장 진출을 위한 국가별 전문성', '라이브 방송 동시 접속자 수 및 매출 보장형', '고소득층 타겟팅의 높은 정확도', '브랜드 가치를 높이는 프리미엄 매체 확보'],
      targets: ['실질적인 구매 전환을 원하는 광고주', '해외 시장 진출을 희망하는 브랜드', '실시간 소통과 판매를 원하는 커머스', '고자산가 및 VIP 타겟팅이 필요한 브랜드', '프리미엄 라이프스타일 향유 고객'],
      pricing: ['판매 금액의 5~15%', '국가별 예산 협의', '방송당 1,000만원 ~', '발송 건당 협의', '구좌당 500만원 /월'],
      creatives: ['판매 유도형 배너/링크', '다국어 번역 광고 소재', '라이브 방송 큐시트/소재', '뉴스레터 디자인/원고', '프리미엄 오프라인 제작물']
    }
  };

  const data: AdProduct[] = [];
  let idCounter = 1;

  realCategories.forEach(cat => {
    const detail = categoryDetails[cat];
    
    for (let i = 0; i < 8; i++) {
      const categoryImages = AD_IMAGES[cat as keyof typeof AD_IMAGES] || AD_IMAGES.SNS;
      const imageUrl = categoryImages[i % categoryImages.length];
      const fitScores: ('HIGH' | 'MID' | 'LOW')[] = ['HIGH', 'MID', 'LOW'];
      
      const company = detail.companies[i % detail.companies.length];
      const title = detail.titles[i % detail.titles.length];
      const tags = detail.tags[i % detail.tags.length];
      const summary = detail.summaries[i % detail.summaries.length];
      const description = detail.descriptions[i % detail.descriptions.length];
      const reason = detail.reasons[i % detail.reasons.length];
      const target = detail.targets[i % detail.targets.length];
      const price = detail.pricing[i % detail.pricing.length];

      data.push({
        id: String(idCounter++),
        title: title,
        companyName: company,
        category: cat,
        subCategory: cat === 'SNS' ? '인플루언서' : 
                     cat === 'APP_PLATFORM' ? '앱설치' : 
                     cat === 'ONLINE_CONTENT' ? '기획 기사' :
                     cat === 'DOOH_OFFLINE' ? '대형 옥외 스크린' :
                     cat === 'ETC' ? '기타' : '일반 광고',
        rating: Number((4.2 + Math.random() * 0.8).toFixed(1)),
        tags: tags,
        priceRange: price,
        minBudget: [100, 300, 500, 1000, 2000, 3000][Math.floor(Math.random() * 6)],
        imageUrl: imageUrl,
        isVerified: Math.random() > 0.3,
        isNew: i < 2, // First 2 of each category are "New"
        isPromotion: i >= 2 && i < 4, // Next 2 are "Promo"
        summary: summary,
        description: description,
        targetOptions: target,
        purposes: ['브랜딩 + 전환 보조', '트래픽 유도', '인지도 확산', '리드 확보'][Math.floor(Math.random() * 4)],
        cpm: '협의 후 결정',
        reach: '상세 문의 필요',
        billingMethod: price.includes('CPM') ? 'CPM' : price.includes('CPC') ? 'CPC' : 'Flat',
        objectives: ['전환 / 구매', '트래픽 / 유입', '브랜딩 / 인지도'],
        fitScore: fitScores[Math.floor(Math.random() * 3)],
        recommendationReason: reason,
        pricingModelDetail: price,
        pricingDetailDesc: '캠페인 규모 및 기간에 따라 유동적인 단가 적용이 가능합니다.',
        targetDetail: cat === 'DOOH_OFFLINE' ? '지역 기반, 성별/연령' : cat === 'SNS' ? '성별/연령, 관심사/행동, 리타겟팅' : '성별/연령, 관심사/행동',
        creativeDetail: cat === 'SNS' || cat === 'ONLINE_CONTENT' ? '이미지, 동영상' : '텍스트, 이미지',
        executionArea: cat === 'DOOH_OFFLINE' ? '수도권 주요 거점' : '국내 전국 단위',
        recyclingAvailable: '가능 (사전 협의 필요)',
        referenceDetail: [`${company} 주요 성공 사례`, '업계 선두 브랜드 집행 이력', '시즌별 캠페인 최적화 성과'],
        reportDetail: '노출, 클릭, 전환 등 핵심 지표가 포함된 전문 리포트 제공',
        cautionDetail: '매체사 가이드 준수 필수, 소재 검수 기간 영업일 기준 3일 소요',
        scenarioDetail: summary
      });
    }
  });

  return data;
};

export const MOCK_PRODUCTS: AdProduct[] = generateMockData();

export const CATEGORIES = [
  { id: 'ALL', label: '전체 광고상품', icon: (props: any) => <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z" /></svg> },
  { id: 'SNS', label: 'SNS', icon: (props: any) => <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 2h10a2 2 0 012 2v16a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2zm5 18h.01" /></svg> },
  { id: 'APP_PLATFORM', label: '앱/플랫폼', icon: (props: any) => <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 22l-10-5.5v-11l10-5.5 10 5.5v11zM12 11l10-5.5M12 11v11M12 11l-10-5.5" /></svg> },
  { id: 'ONLINE_CONTENT', label: '온라인 콘텐츠', icon: (props: any) => <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z M10 8l7 4-7 4V8z" /></svg> },
  { id: 'DOOH_OFFLINE', label: 'DOOH/오프라인', icon: (props: any) => <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z M12 7a3 3 0 100 6 3 3 0 000-6z" /></svg> },
  { id: 'ETC', label: '기타', icon: (props: any) => <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h.01M12 12h.01M19 12h.01" /></svg> },
];
