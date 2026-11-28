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
      },
      {
        label: '버스대절 문의하기',
        badge: 'INQUIRY',
        heading: '빠르고 간편한 버스 대절 견적 문의',
        desc: '출발일, 탑승 인원, 노선과 연락처를 입력하시면 담당자가 확인 후 안내해 드립니다.',
        point: '메인 버스대절 문의하기 표에서 바로 작성 가능'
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