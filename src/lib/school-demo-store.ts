"use client";

import { useSyncExternalStore } from "react";

export type Student = {
  id: number;
  name: string;
  className: string;
  bus: boolean;
  tuitionPaid: boolean;
  transportPaid: boolean;
};

export type SchoolAnnouncement = {
  id: number;
  audience: "public" | "parents" | "staff";
  title: string;
  content: string;
  author: string;
  date: string;
};

export type SchoolEvent = { id: number; title: string; date: string; kind: string };
export type SchoolPhoto = { id: number; title: string; image?: string };
export type SchoolLead = {
  id: number;
  name: string;
  phone: string;
  email: string;
  classIndex: number;
};
export type SchoolMessage = { id: number; author: string; message: string };

export type SchoolDemoData = {
  students: Student[];
  classes: { name: string; capacity: number; enrolled: number }[];
  bus: { capacity: number; enrolled: number };
  absences: { studentId: number; date: string }[];
  teacherAbsences: { name: string; date: string; reason: string }[];
  leads: SchoolLead[];
  announcements: SchoolAnnouncement[];
  expenses: { id: number; label: string; amount: number }[];
  events: SchoolEvent[];
  photos: SchoolPhoto[];
  messages: Record<string, SchoolMessage[]>;
};

const today = () => new Date().toISOString().slice(0, 10);

const initialData: SchoolDemoData = {
  students: [
    { id: 1, name: "Amine Benali", className: "Primaire", bus: true, tuitionPaid: true, transportPaid: true },
    { id: 2, name: "Sara El Idrissi", className: "Collège", bus: true, tuitionPaid: false, transportPaid: false },
    { id: 3, name: "Youssef Naciri", className: "Early Years", bus: false, tuitionPaid: true, transportPaid: false },
    { id: 4, name: "Lina Tazi", className: "Primaire", bus: true, tuitionPaid: false, transportPaid: true },
    { id: 5, name: "Omar Alaoui", className: "Lycée", bus: false, tuitionPaid: true, transportPaid: false },
    { id: 6, name: "Nour Bennani", className: "Collège", bus: true, tuitionPaid: false, transportPaid: false },
  ],
  classes: [
    { name: "Early Years", capacity: 30, enrolled: 26 },
    { name: "Primaire", capacity: 120, enrolled: 104 },
    { name: "Collège", capacity: 90, enrolled: 71 },
    { name: "Lycée", capacity: 80, enrolled: 58 },
    { name: "Pathway International", capacity: 40, enrolled: 22 },
  ],
  bus: { capacity: 60, enrolled: 44 },
  absences: [],
  teacherAbsences: [],
  leads: [],
  announcements: [
    { id: 1, audience: "public", title: "Inscriptions ouvertes 2027–28", content: "Réservez votre visite du campus dès aujourd’hui.", author: "Direction", date: today() },
    { id: 2, audience: "parents", title: "Réunion parents-professeurs", content: "Samedi à 10 h, salle polyvalente.", author: "Direction", date: today() },
    { id: 3, audience: "staff", title: "Conseil de classe vendredi", content: "Notes à saisir avant jeudi 17 h.", author: "Direction", date: today() },
  ],
  expenses: [
    { id: 1, label: "Salaires", amount: 90000 },
    { id: 2, label: "Électricité et eau", amount: 8000 },
  ],
  events: [
    { id: 1, title: "Fête annuelle « Annual Day »", date: "2026-12-20", kind: "Fête" },
    { id: 2, title: "Club de robotique", date: "2026-12-10", kind: "Parascolaire" },
  ],
  photos: [
    { id: 1, title: "Classes modernes" },
    { id: 2, title: "Sport et fitness" },
    { id: 3, title: "Arts et créativité" },
    { id: 4, title: "Clubs et activités" },
  ],
  messages: {
    staff: [{ id: 1, author: "Direction", message: "Bienvenue dans le canal interne." }],
  },
};

let snapshot: SchoolDemoData | undefined;
const listeners = new Set<() => void>();
const storageKey = "oakridge-school-demo-v1";

function getSnapshot() {
  if (snapshot) return snapshot;

  try {
    const saved = localStorage.getItem(storageKey);
    snapshot = saved ? (JSON.parse(saved) as SchoolDemoData) : initialData;
  } catch (error) {
    console.error("Impossible de lire les données de démonstration enregistrées.", error);
    snapshot = initialData;
  }

  return snapshot;
}

function getServerSnapshot() {
  return initialData;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== storageKey) return;
    snapshot = undefined;
    listener();
  };
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function updateSchoolDemo(
  updater: (data: SchoolDemoData) => SchoolDemoData,
) {
  const next = updater(structuredClone(getSnapshot()));
  snapshot = next;

  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch (error) {
    console.error("Impossible d’enregistrer les données de démonstration.", error);
  }

  listeners.forEach((listener) => listener());
}

export function useSchoolDemo() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
