export type Lang = 'ko' | 'en';

const ko = {
  locale: 'ko-KR',
  ogLocale: 'ko_KR',
  siteTitle: '소프트웨어 엔지니어 박범민의 개발 블로그',
  siteDescription: '경력 8년의 소프트웨어 엔지니어입니다. AI 엔지니어에 도전하면서 만들고 배운 것을 적습니다.',
  skip: '메인 콘텐츠로 바로가기',
  home: '홈',
  mainNav: '주요 네비게이션',
  articles: '모아보기',
  thoughts: '생각',
  books: '책',
  timeline: '타임라인',
  about: 'About',
  openSearch: '검색 열기',
  switchLang: 'Read in English',
  topics: '주제',
  latest: '최근 글',
  allArticles: '전체 글 보기',
  articlesDescription: '웹 프론트엔드, 인프라, 앱, 알고리즘 글을 주제별로 묶은 전체 목록입니다.',
  articlesIntro: (n: number) => `글 ${n}개를 주제별로 묶었습니다.`,
  postCount: (n: number) => `글 ${n}개`,
  viewAll: (n: number) => `${n}개 모두 보기`,
  timelineDescription: '2019년부터 지금까지 쓴 글을 최신순으로 모았습니다.',
  empty: '아직 작성된 글이 없습니다.',
  typeArticle: '글',
  typeThought: '생각',
  typeBook: '책',
  minutes: (n: number) => `${n}분`,
  views: '조회수',
  updated: '최종 수정',
  toc: '목차',
  sameTopic: '같은 주제의 글',
  previous: '이전 글',
  next: '다음 글',
  totalViews: '누적 조회',
  visitors: '방문자',
  rss: 'RSS 피드',
  aboutDescription: '소프트웨어 엔지니어 박범민의 블로그 소개입니다.',
  aboutTopics: '다루는 주제',
  aboutLinks: '링크',
  aboutSource: '블로그 소스',
  search: '검색',
  closeSearch: '검색 닫기',
  searchPlaceholder: '글 제목, 내용, 태그로 검색...',
  searchHint: '제목, 본문, 태그에서 찾습니다.',
  searchShortcut: '로 언제든지 검색할 수 있습니다.',
  searchOr: '또는',
  searchNone: '검색 결과가 없습니다.',
  searchRetry: '다른 키워드로 다시 시도해보세요.',
  searchLoading: '검색 중...',
  searchResults: '검색 결과',
  searchError: '검색 인덱스를 불러오지 못했습니다. 페이지를 새로고침해 주세요.'
};

export type Dictionary = typeof ko;

const en: Dictionary = {
  locale: 'en-US',
  ogLocale: 'en_US',
  siteTitle: 'Software Engineering Blog by Beom Min Park',
  siteDescription: 'I am a software engineer with 8 years of experience, now working toward AI engineering. I write down what I build and learn along the way.',
  skip: 'Skip to main content',
  home: 'home',
  mainNav: 'Main navigation',
  articles: 'Topics',
  thoughts: 'Thoughts',
  books: 'Books',
  timeline: 'Timeline',
  about: 'About',
  openSearch: 'Open search',
  switchLang: '한국어로 보기',
  topics: 'Topics',
  latest: 'Latest posts',
  allArticles: 'All posts',
  articlesDescription: 'Every post, grouped by topic.',
  articlesIntro: (n) => `${n} posts grouped by topic.`,
  postCount: (n) => `${n} posts`,
  viewAll: (n) => `View all ${n}`,
  timelineDescription: 'Every post so far, newest first.',
  empty: 'Nothing here yet.',
  typeArticle: 'Post',
  typeThought: 'Thought',
  typeBook: 'Book',
  minutes: (n) => `${n} min`,
  views: 'Views',
  updated: 'Last updated',
  toc: 'Contents',
  sameTopic: 'Posts in this topic',
  previous: 'Previous',
  next: 'Next',
  totalViews: 'Total views',
  visitors: 'Visitors',
  rss: 'RSS feed',
  aboutDescription: 'About the blog of Beom Min Park, a software engineer.',
  aboutTopics: 'What I write about',
  aboutLinks: 'Links',
  aboutSource: 'Blog source',
  search: 'Search',
  closeSearch: 'Close search',
  searchPlaceholder: 'Search titles, content and tags...',
  searchHint: 'Searches titles, content and tags.',
  searchShortcut: 'opens search from anywhere.',
  searchOr: 'or',
  searchNone: 'No results.',
  searchRetry: 'Try a different keyword.',
  searchLoading: 'Searching...',
  searchResults: 'Search results',
  searchError: 'Could not load the search index. Please refresh the page.'
};

const dictionaries: Record<Lang, Dictionary> = { ko, en };

export const useDictionary = (lang: Lang): Dictionary => dictionaries[lang];

// Korean lives at the root, English under /en. Paths always end with a slash.
export function localePath(lang: Lang, path = '/'): string {
  const normalized = path.endsWith('/') ? path : `${path}/`;
  return lang === 'en' ? `/en${normalized}` : normalized;
}

export const getLang = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'ko');

export const stripLang = (pathname: string): string => pathname.replace(/^\/en(?=\/|$)/, '') || '/';
