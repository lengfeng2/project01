import { defineStore } from 'pinia'
import type { StudyRecord, FavoriteItem, WrongItem } from '@/types'

export const useAppStore = defineStore('app', {
  state: () => ({
    studyHistory: [] as StudyRecord[],
    favorites: [] as FavoriteItem[],
    wrongList: [] as WrongItem[]
  }),
  
  getters: {
    recentHistory: (state) => {
      return [...state.studyHistory]
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, 10)
    }
  },
  
  actions: {
    loadFromStorage() {
      try {
        const history = localStorage.getItem('studyHistory')
        if (history) {
          this.studyHistory = JSON.parse(history)
        }
        
        const favorites = localStorage.getItem('favorites')
        if (favorites) {
          this.favorites = JSON.parse(favorites)
        }
        
        const wrongList = localStorage.getItem('wrongList')
        if (wrongList) {
          this.wrongList = JSON.parse(wrongList)
        }
      } catch (e) {
        console.error('Failed to load from localStorage:', e)
      }
    },
    
    saveToStorage() {
      try {
        localStorage.setItem('studyHistory', JSON.stringify(this.studyHistory))
        localStorage.setItem('favorites', JSON.stringify(this.favorites))
        localStorage.setItem('wrongList', JSON.stringify(this.wrongList))
      } catch (e) {
        console.error('Failed to save to localStorage:', e)
      }
    },
    
    addStudyRecord(char: string, practiceCount: number = 1, testScore?: number) {
      const existingIndex = this.studyHistory.findIndex(r => r.char === char)
      const now = Date.now()
      
      if (existingIndex >= 0) {
        this.studyHistory[existingIndex].timestamp = now
        this.studyHistory[existingIndex].practiceCount += practiceCount
        if (testScore !== undefined) {
          this.studyHistory[existingIndex].testScore = testScore
        }
      } else {
        this.studyHistory.push({
          char,
          timestamp: now,
          practiceCount,
          testScore
        })
      }
      
      this.saveToStorage()
    },
    
    toggleFavorite(char: string) {
      const existingIndex = this.favorites.findIndex(f => f.char === char)
      
      if (existingIndex >= 0) {
        this.favorites.splice(existingIndex, 1)
      } else {
        this.favorites.unshift({
          char,
          timestamp: Date.now()
        })
      }
      
      this.saveToStorage()
    },
    
    isFavorite(char: string): boolean {
      return this.favorites.some(f => f.char === char)
    },
    
    addWrongItem(char: string, wrongStrokes: number[]) {
      const existingIndex = this.wrongList.findIndex(w => w.char === char)
      
      if (existingIndex >= 0) {
        this.wrongList[existingIndex].timestamp = Date.now()
        this.wrongList[existingIndex].wrongStrokes = [...new Set([...this.wrongList[existingIndex].wrongStrokes, ...wrongStrokes])]
      } else {
        this.wrongList.unshift({
          char,
          timestamp: Date.now(),
          wrongStrokes
        })
      }
      
      this.saveToStorage()
    },
    
    removeWrongItem(char: string) {
      const index = this.wrongList.findIndex(w => w.char === char)
      if (index >= 0) {
        this.wrongList.splice(index, 1)
        this.saveToStorage()
      }
    }
  }
})
