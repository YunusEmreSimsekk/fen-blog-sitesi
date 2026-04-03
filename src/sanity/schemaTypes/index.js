// src/sanity/schemaTypes/index.js
import material from './material'
import teacher from './teacher'
import video from './video'
import project from './project' // 1. Yeni şemayı içe aktar

export const schemaTypes = [
  material,
  teacher,
  video,
  project, // 2. Listeye ekle
]