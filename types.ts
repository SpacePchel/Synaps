export enum AppScreen {
  LANDING = 'LANDING',
  TUTORIAL = 'TUTORIAL',
  BASIC_REGISTER = 'BASIC_REGISTER',
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER', // The 9-step flow
  MAIN = 'MAIN',
}

export enum MainTab {
  RESEARCHERS = 'RESEARCHERS',
  CHATS = 'CHATS',
  COMMUNITY = 'COMMUNITY',
  PROFILE = 'PROFILE',
}

export interface User {
  id: string;
  name: string;
  age: number;
  city: string;
  discipline: string; // e.g., Biology, Physics
  specialization?: string; // e.g., Genetics
  university?: string; // e.g., МГУ, МГТУ им. Баумана
  degree?: string; // Candidate, Doctor
  title?: string; // Professor
  educationLevel?: string; // e.g., Высшее
  gender?: 'male' | 'female';
  avatar: string;
  bio?: string;
  isOnline?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isMe: boolean;
}

export interface ChatSession {
  id: string;
  userId: string; // The other person
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export interface Post {
  id: string;
  authorId: string;
  content: string;
  likes: number;
  comments: number;
  timestamp: string;
}

export interface ScientificEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  discipline: string;
  organizerId: string;
  attendeesCount: number;
  isJoined?: boolean;
}
