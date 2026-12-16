import type { Lang } from '../i18n';

// Single source of truth for article topics (order = display order)
export const TOPIC_IDS = ['web', 'infra', 'app', 'algorithm', 'blog'] as const;

export type TopicId = (typeof TOPIC_IDS)[number];

export interface Topic {
  id: TopicId;
  label: string;
  description: string;
  color: string;
  tint: string;
  en: { label: string; description: string };
}

export const topics: Record<TopicId, Topic> = {
  web: {
    id: 'web',
    label: '웹 프론트엔드',
    description: 'Vanilla JS, Vue, Nuxt와 브라우저 기능을 다룬 글입니다.',
    color: '#1d4ed8',
    tint: '#e8effd',
    en: { label: 'Web Frontend', description: 'Posts on Vanilla JS, Vue, Nuxt and browser features.' }
  },
  infra: {
    id: 'infra',
    label: '개발 환경/인프라',
    description: 'Git, 배포 자동화, 알림, Mac 설정을 정리한 글입니다.',
    color: '#0f766e',
    tint: '#e1f3f0',
    en: { label: 'Dev Setup & Infra', description: 'Posts on Git, deploy automation, alerts and Mac setup.' }
  },
  app: {
    id: 'app',
    label: '안드로이드/앱',
    description: '자바와 코틀린, 안드로이드, React Native를 공부하며 쓴 글입니다.',
    color: '#15803d',
    tint: '#e6f4e9',
    en: { label: 'Android & Apps', description: 'Posts from learning Java, Kotlin, Android and React Native.' }
  },
  algorithm: {
    id: 'algorithm',
    label: '알고리즘',
    description: '백준 알고리즘 문제를 풀면서 정리한 접근 방법과 코드입니다.',
    color: '#b45309',
    tint: '#fbf0de',
    en: { label: 'Algorithms', description: 'Solutions to Baekjoon Online Judge (BOJ) problems.' }
  },
  blog: {
    id: 'blog',
    label: '블로그 제작기',
    description: 'Jekyll에서 Nuxt로 옮기며 이 블로그를 고쳐 온 과정입니다.',
    color: '#be185d',
    tint: '#fce9f1',
    en: { label: 'Building This Blog', description: 'How I rebuilt this blog, moving from Jekyll to Nuxt.' }
  }
};

export function getTopic(id: TopicId, lang: Lang): Topic {
  const topic = topics[id];
  return lang === 'en' ? { ...topic, ...topic.en } : topic;
}
