import type { CourseMeta } from '../types';

export const COURSES_META: CourseMeta[] = [
  {
    id: 'csci60',
    code: 'CSCI 60',
    title: '面向对象与内存底层',
    englishTitle: 'Object-Oriented Programming in C++',
    professor: '授课教授 · C++ 核心课',
    tagline: '从手绘 Stack/Heap 内存图到 Rule of Three、模板链表与自定义迭代器',
    accent: 'indigo',
    credits: 5,
  },
  {
    id: 'csci61',
    code: 'CSCI 61',
    title: '数据结构与算法引擎',
    englishTitle: 'Data Structures & Algorithms',
    professor: '授课教授 · 数据结构核心课',
    tagline: '栈队列调度、BST/堆/B-Tree 平衡法庭、哈希聚集与《老友记》实战题库',
    accent: 'emerald',
    credits: 5,
  },
  {
    id: 'csci62',
    code: 'CSCI 62',
    title: '系统工程、AI 与底层安全',
    englishTitle: 'Advanced Programming & Systems',
    professor: '授课教授 · 进阶编程与系统',
    tagline: '148 人社交网络、图论与多态、机器学习边界、Buffer Overflow 与 RSA 破译',
    accent: 'rose',
    credits: 5,
  },
];

export function getCourseMeta(id: CourseMeta['id']): CourseMeta {
  return COURSES_META.find((c) => c.id === id) ?? COURSES_META[0];
}
