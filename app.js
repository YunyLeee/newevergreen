const menuData = {
  company: {
    title: '회사소개',
    items: [
      {
        label: '대표 인사말',
        badge: 'CEO MESSAGE',
        heading: '안전과 품격으로 여정을 잇는 뉴에버그린관광',
        desc: '모든 이동 시간이 즐겁고 편안한 기억이 되도록 세심한 안전 관리와 친절한 안내를 약속드립니다.',
        point: '전 차량 정기 안전점검 및 전문 운전기사 배차'
      },
      {
        label: '기업정보',
        badge: 'COMPANY INFO',
        heading: '체계적인 배차 시스템과 탄탄한 운영 기반',
        desc: '기업 출퇴근, 학교 체험학습, 단체 여행까지 목적에 맞는 차량과 일정 설계를 제공합니다.',
        point: '실시간 운행 모니터링 및 맞춤 노선 컨설팅'
      },
      {
        label: '사업분야',
        badge: 'BUSINESS AREAS',
        heading: '통근·셔틀부터 단체관광·의전까지 6대 핵심 분야',
        desc: '고객 일정과 인원 규모에 최적화된 차량 운영으로 빈틈없는 이동 경험을 만듭니다.',
        point: '메인 화면 사업분야 섹션에서 상세 항목 확인 가능'
      },
      {
        label: '연혁',
        badge: 'HISTORY',
        heading: '신뢰를 쌓아온 발자취',
        desc: '지역 기반 단체 운송에서 시작해 기업 셔틀, 수학여행, 전국 관광 노선으로 영역을 넓혀왔습니다.',
        point: '무사고 안전 운행 기조 유지 및 서비스 고도화'
      },
      {
        label: '경영이념',
        badge: 'PHILOSOPHY',
        heading: '안전 최우선 · 정직한 안내 · 따뜻한 동행',
        desc: '차량 청결과 정시성, 투명한 견적 안내를 바탕으로 다시 찾고 싶은 운송 파트너가 됩니다.',
        point: '고객 중심 운영과 지속 가능한 안전 문화'
      }
    ]
  },
  notice: {
    title: '소식공고',
    items: [
      {
        label: '공지사항',
        badge: 'NOTICE',
        heading: '성수기 단체 대절 예약 및 운행 안내',
        desc: '성수기·연휴 기간 배차 문의가 집중되오니 출발일 기준 여유 있게 일정을 확정해 주세요.',
        point: '출발지·경유지·인원 확정 시 빠른 배차 가능'
      },
      {
        label: '전자공고',
        badge: 'E-DISCLOSURE',
        heading: '주요 공고 및 법정 안내 사항',
        desc: '회사 주요 공고와 운영 관련 안내 사항을 투명하게 게시하는 공간입니다.',
        point: '정기 공고 및 안내문 순차 등록'
      },
      {
        label: '대외수상',
        badge: 'AWARDS',
        heading: '안전 운행 및 서비스 품질 인정 기록',
        desc: '승객 안전 관리와 친절 서비스 노력을 인정받은 주요 수상 내역을 소개합니다.',
        point: '메인 수상내역 영역에서 자동 롤링으로 확인'
      },
      {
        label: '이용후기',
        badge: 'REVIEWS',
        heading: '실제 이용 고객들의 생생한 여정 후기',
        desc: '학교, 기업, 동호회, 가족 모임에서 남겨주신 소중한 탑승 후기를 모았습니다.',
        point: '차량 컨디션, 기사님 친절도, 시간 준수 후기 중심'
      }
    ]
  },
  guide: {
    title: '이용안내',
    items: [
      {
        label: '오시는 길',
        badge: 'LOCATION',
        heading: '뉴에버그린관광 찾아오시는 길',
        desc: '상담 및 방문 안내를 위한 위치 정보와 주차·교통 안내를 제공합니다.',
        point: '메인 오시는 길 섹션에서 위치 및 주소 확인 가능'
      },
      {
        label: 'FAQ',
        badge: 'FREQUENTLY ASKED',
        heading: '버스 대절 자주 묻는 질문',
        desc: '견적 산출 기준, 경유지 추가, 예약 변경 및 취소 규정 등 궁금증을 빠르게 해결하세요.',
        point: '인원·일정·노선별 맞춤 안내 제공'
      }
    ]
  }
};

const headerEl = document.querySelector('.site-header');
const navItems = document.querySelectorAll('.nav-item');
const megaPanel = document.getElementById('megaPanel');
const subMenuList = document.getElementById('subMenuList');
const subPreviewBox = document.getElementById('subPreviewBox');

let activeGroup = null;

function renderPreview(item) {
  subPreviewBox.innerHTML = `
    <span class="preview-badge">${item.badge}</span>
    <h3 class="preview-title">${item.heading}</h3>
    <p class="preview-desc">${item.desc}</p>
    <p class="preview-point">${item.point}</p>
  `;
}

function renderGroup(groupKey) {
  const group = menuData[groupKey];
  if (!group) return;

  activeGroup = groupKey;
  subMenuList.innerHTML = '';

  group.items.forEach((item, index) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sub-menu-btn' + (index === 0 ? ' is-active' : '');
    btn.textContent = item.label;

    btn.addEventListener('mouseenter', () => {
      subMenuList.querySelectorAll('.sub-menu-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderPreview(item);
    });

    btn.addEventListener('focus', () => {
      subMenuList.querySelectorAll('.sub-menu-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderPreview(item);
    });

    li.appendChild(btn);
    subMenuList.appendChild(li);
  });

  renderPreview(group.items[0]);
  megaPanel.classList.add('is-open');
}

navItems.forEach((navItem) => {
  const groupKey = navItem.dataset.group;
  navItem.addEventListener('mouseenter', () => {
    renderGroup(groupKey);
  });
  navItem.querySelector('.nav-trigger').addEventListener('click', () => {
    if (activeGroup === groupKey && megaPanel.classList.contains('is-open')) {
      megaPanel.classList.remove('is-open');
    } else {
      renderGroup(groupKey);
    }
  });
});

headerEl.addEventListener('mouseleave', () => {
  megaPanel.classList.remove('is-open');
  activeGroup = null;
});

const businessData = [
  {
    num: '01',
    title: '기업 통근·셔틀',
    desc: '출퇴근 시간대와 노선에 맞춘 정기 차량 운영으로 임직원의 편리하고 안전한 이동을 지원합니다.',
    highlight: '고정 노선 관리 · 정시 출발 중심 운영'
  },
  {
    num: '02',
    title: '학교 체험학습·수학여행',
    desc: '학생 안전 기준과 동선 효율을 고려한 차량 배차로 현장학습과 단체 이동을 든든하게 뒷받침합니다.',
    highlight: '안전 점검 강화 · 인원별 맞춤 차량 구성'
  },
  {
    num: '03',
    title: '국내외 단체관광',
    desc: '풍경과 휴식이 어우러지는 여행 일정에 맞춰 쾌적한 승차감과 여유로운 이동 흐름을 제공합니다.',
    highlight: '장거리·다일정 투어 대응 · 맞춤 일정 조율'
  },
  {
    num: '04',
    title: '관공서·기관 행사',
    desc: '세미나, 워크숍, 공식 행사 등 다중 인원이 함께 이동하는 일정에 차질 없는 배차를 진행합니다.',
    highlight: '다수 차량 연계 배차 · 현장 일정 밀착 대응'
  },
  {
    num: '05',
    title: '웨딩·가족·모임 대절',
    desc: '하객 수송, 가족 여행, 동호회 모임 등 소중한 날의 이동을 편안하고 품격 있게 연결합니다.',
    highlight: '출발·경유·복귀 시간 유연 조율'
  },
  {
    num: '06',
    title: 'VIP·맞춤 의전 운행',
    desc: '초청 인사 및 주요 방문객을 위해 정숙성과 세심한 안내를 갖춘 맞춤형 이동 서비스를 제공합니다.',
    highlight: '사전 동선 점검 · 프라이빗 안내 지원'
  }
];

const businessList = document.getElementById('businessList');
const businessDetail = document.getElementById('businessDetail');

function renderBusinessDetail(item) {
  businessDetail.innerHTML = `
    <span class="business-num">FIELD ${item.num}</span>
    <h3 class="business-heading">${item.title}</h3>
    <p class="business-desc">${item.desc}</p>
    <p class="business-highlight">${item.highlight}</p>
  `;
}

if (businessList && businessDetail) {
  businessData.forEach((item, idx) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'business-btn' + (idx === 0 ? ' is-active' : '');
    btn.textContent = `${item.num}. ${item.title}`;

    btn.addEventListener('mouseenter', () => {
      businessList.querySelectorAll('.business-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderBusinessDetail(item);
    });

    btn.addEventListener('click', () => {
      businessList.querySelectorAll('.business-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderBusinessDetail(item);
    });

    li.appendChild(btn);
    businessList.appendChild(li);
  });

  renderBusinessDetail(businessData[0]);
}

const awardsData = [
  {
    year: '2025',
    title: '안전운행 우수 운수업체 표창',
    org: '교통안전 관련 기관'
  },
  {
    year: '2024',
    title: '관광서비스 품질 인증 우수상',
    org: '지역 관광진흥협의회'
  },
  {
    year: '2023',
    title: '무사고 안전관리 모범기업 선정',
    org: '전세버스운송사업조합'
  },
  {
    year: '2022',
    title: '고객만족 친절운행 우수기업 표창',
    org: '지역 경제·관광 협회'
  },
  {
    year: '2021',
    title: '친환경·정비우수 차량관리 인증',
    org: '교통환경안전센터'
  }
];

const awardsTrack = document.getElementById('awardsTrack');

if (awardsTrack) {
  const loopItems = [...awardsData, ...awardsData];
  loopItems.forEach((award) => {
    const card = document.createElement('article');
    card.className = 'award-card';
    card.innerHTML = `
      <span class="award-year">${award.year}</span>
      <h3 class="award-title">${award.title}</h3>
      <p class="award-org">${award.org}</p>
    `;
    awardsTrack.appendChild(card);
  });
}

const noticeData = [
  {
    category: '안내',
    title: '성수기 단체 대절 사전 예약 접수 안내',
    date: '2026.11.20',
    summary: '출발일·경유지·예상 탑승 인원을 미리 알려주시면 일정에 맞는 차량 배정과 견적을 빠르게 안내해 드립니다.'
  },
  {
    category: '안전',
    title: '전 차량 정기 안전점검 및 실내 방역 완료',
    date: '2026.11.12',
    summary: '승객 여러분이 안심하고 탑승하실 수 있도록 주요 장치 점검과 청결 관리를 정기적으로 진행하고 있습니다.'
  },
  {
    category: '기업',
    title: '통근·셔틀 정기 운행 노선 상담 안내',
    date: '2026.10.28',
    summary: '기업 출퇴근 및 기관 단체 이동을 위한 맞춤 노선 설계와 정기 계약 상담을 운영 중입니다.'
  },
  {
    category: '소식',
    title: '뉴에버그린관광 홈페이지 개편 안내',
    date: '2026.10.15',
    summary: '사업분야와 수상내역, 버스대절 문의 정보를 한눈에 보실 수 있도록 새 페이지를 준비했습니다.'
  }
];

const noticeTableBody = document.getElementById('noticeTableBody');
const noticeDetailCard = document.getElementById('noticeDetailCard');
const noticeCount = document.getElementById('noticeCount');

function renderNoticeDetail(item) {
  if (!noticeDetailCard || !item) return;
  noticeDetailCard.innerHTML = `
    <div>
      <div class="notice-detail-top">
        <span class="notice-badge">${item.category}</span>
        <span class="notice-date">${item.date}</span>
      </div>
      <h4 class="notice-detail-title">${item.title}</h4>
      <p class="notice-detail-body">${item.summary}</p>
    </div>
    <p class="notice-detail-foot">세부 일정 및 견적은 버스대절 문의하기를 이용해 주세요.</p>
  `;
}

if (noticeTableBody && noticeDetailCard) {
  if (noticeCount) {
    noticeCount.textContent = `총 ${noticeData.length}건`;
  }

  noticeData.forEach((item, index) => {
    const tr = document.createElement('tr');
    if (index === 0) tr.classList.add('is-selected');

    tr.innerHTML = `
      <td><span class="notice-badge">${item.category}</span></td>
      <td class="notice-subject">${item.title}</td>
      <td class="notice-date">${item.date}</td>
    `;

    tr.addEventListener('click', () => {
      noticeTableBody.querySelectorAll('tr').forEach((row) => row.classList.remove('is-selected'));
      tr.classList.add('is-selected');
      renderNoticeDetail(item);
    });

    noticeTableBody.appendChild(tr);
  });

  renderNoticeDetail(noticeData[0]);
}

const inquiryForm = document.getElementById('inquiryForm');
const inquiryResult = document.getElementById('inquiryResult');

if (inquiryForm && inquiryResult) {
  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const date = document.getElementById('inqDate').value;
    const people = document.getElementById('inqPeople').value;
    const origin = document.getElementById('inqOrigin').value.trim();
    const destination = document.getElementById('inqDest').value.trim();
    const name = document.getElementById('inqName').value.trim();
    const phone = document.getElementById('inqPhone').value.trim();
    const memo = document.getElementById('inqMemo').value.trim();

    inquiryResult.hidden = false;
    inquiryResult.innerHTML = `
      <strong>문의 내용이 정리되었습니다.</strong><br />
      <strong>${name}</strong> (${phone}) · 출발일 <strong>${date}</strong> · 예상 <strong>${people}명</strong><br />
      노선: <strong>${origin} → ${destination}</strong>${memo ? `<br />메모: ${memo}` : ''}
    `;
  });

  inquiryForm.addEventListener('reset', () => {
    inquiryResult.hidden = true;
    inquiryResult.innerHTML = '';
  });
}

const inquiryModal = document.getElementById('inquiryModal');
const closeInquiryModalBtn = document.getElementById('closeInquiryModal');
const openInquiryTriggers = document.querySelectorAll('[data-open-inquiry]');

function openInquiryModal() {
  if (!inquiryModal) return;
  inquiryModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeInquiryModal() {
  if (!inquiryModal) return;
  inquiryModal.hidden = true;
  document.body.style.overflow = '';
}

openInquiryTriggers.forEach((trigger) => {
  trigger.addEventListener('click', openInquiryModal);
});

if (closeInquiryModalBtn) {
  closeInquiryModalBtn.addEventListener('click', closeInquiryModal);
}

if (inquiryModal) {
  inquiryModal.addEventListener('click', (event) => {
    if (event.target === inquiryModal) {
      closeInquiryModal();
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && inquiryModal && !inquiryModal.hidden) {
    closeInquiryModal();
  }
});

const podiumData = [
  {
    title: '단체 관광·힐링 투어',
    desc: '산악회, 동호회, 가족 여행까지 편안한 이동을 책임집니다.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: '기업 통근·정기 셔틀',
    desc: '정시성과 쾌적함을 갖춘 맞춤형 정기 운행 노선을 지원합니다.',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: '학교·기관·의전 배차',
    desc: '현장 답사와 안전 점검을 바탕으로 신뢰할 수 있는 운행을 제공합니다.',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80'
  }
];

const podiumTrack = document.getElementById('podiumTrack');
const podiumDots = document.getElementById('podiumDots');
const podiumPrevBtn = document.getElementById('podiumPrevBtn');
const podiumNextBtn = document.getElementById('podiumNextBtn');

if (podiumTrack && podiumData.length === 3) {
  let rankOneIndex = 0; // 현재 1위(정면 중앙)로 올라온 사진 번호(0, 1, 2)

  function renderPodium() {
    podiumTrack.innerHTML = '';

    podiumData.forEach((item, idx) => {
      // rankOneIndex 기준으로 1위(0), 2위(1), 3위(2) 순위 계산
      const offset = (idx - rankOneIndex + 3) % 3;
      const rankNumber = offset + 1; // 1, 2, 3

      const card = document.createElement('article');
      card.className = `podium-card is-rank-${rankNumber}`;
      card.innerHTML = `
        <img src="${item.image}" alt="${item.title}" />
        <div class="podium-card-overlay">
          <span class="podium-rank-badge">${rankNumber}위</span>
          <div>
            <h3 class="podium-card-title">${item.title}</h3>
            <p class="podium-card-desc">${item.desc}</p>
          </div>
        </div>
      `;

      // 2위·3위 카드를 눌러도 정면 1위로 올라오게 연결
      if (rankNumber !== 1) {
        card.addEventListener('click', () => {
          rankOneIndex = idx;
          renderPodium();
        });
      }

      podiumTrack.appendChild(card);
    });

    if (podiumDots) {
      podiumDots.innerHTML = '';
      podiumData.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `podium-dot ${idx === rankOneIndex ? 'is-active' : ''}`;
        dot.setAttribute('aria-label', `${idx + 1}번째 사진 보기`);
        dot.addEventListener('click', () => {
          rankOneIndex = idx;
          renderPodium();
        });
        podiumDots.appendChild(dot);
      });
    }
  }

  if (podiumPrevBtn) {
    podiumPrevBtn.addEventListener('click', () => {
      rankOneIndex = (rankOneIndex - 1 + 3) % 3;
      renderPodium();
    });
  }

  if (podiumNextBtn) {
    podiumNextBtn.addEventListener('click', () => {
      rankOneIndex = (rankOneIndex + 1) % 3;
      renderPodium();
    });
  }

  renderPodium();
}