// src/firebase/firestore.js
// All database read/write functions — one place for all Firestore logic

import { db } from './config'
import {
  collection, addDoc, getDocs,
  query, where, serverTimestamp,
  deleteDoc, doc
} from 'firebase/firestore'

// ── MOOD ──────────────────────────────────────────────────────────────────────
export async function saveMood(userId, mood) {
  await addDoc(collection(db, 'moods'), {
    userId,
    mood,
    createdAt: serverTimestamp(),
  })
}

export async function getMoods(userId) {
  const q = query(
    collection(db, 'moods'),
    where('userId', '==', userId)
  )
  const snap = await getDocs(q)
  return snap.docs
    .map(d => ({ id: d.id, ...d.data() }))
    .sort((a, b) => b.createdAt?.toMillis?.() - a.createdAt?.toMillis?.()) // sort client-side
}

// ── JOURNAL ───────────────────────────────────────────────────────────────────
export async function saveJournal(userId, text) {
  await addDoc(collection(db, 'journals'), {
    userId,
    text,
    createdAt: serverTimestamp(),
  })
}

export async function getJournals(userId) {
  const q = query(
    collection(db, 'journals'),
    where('userId', '==', userId)
  )
  const snap = await getDocs(q)
  return snap.docs
    .map(d => ({ id: d.id, ...d.data() }))
    .sort((a, b) => b.createdAt?.toMillis?.() - a.createdAt?.toMillis?.())
}

export async function deleteJournal(id) {
  await deleteDoc(doc(db, 'journals', id))
}

// ── HABITS ────────────────────────────────────────────────────────────────────
export async function addHabit(userId, name, color) {
  await addDoc(collection(db, 'habits'), {
    userId, name, color, completions: [], createdAt: serverTimestamp()
  })
}
export async function getHabits(userId) {
  const q = query(collection(db, 'habits'), where('userId', '==', userId))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
    .sort((a, b) => a.createdAt?.toMillis?.() - b.createdAt?.toMillis?.())
}
export async function deleteHabit(id) { await deleteDoc(doc(db, 'habits', id)) }
export async function toggleHabitDay(id, dateKey, isDone) {
  await updateDoc(doc(db, 'habits', id), {
    completions: isDone ? arrayRemove(dateKey) : arrayUnion(dateKey)
  })
}
