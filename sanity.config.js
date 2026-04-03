import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
// 👇 BURAYI DEĞİŞTİRDİK
import { schemaTypes } from './src/sanity/schemaTypes' 

export default defineConfig({
  name: 'default',
  title: 'Fen Sanatı Admin',

  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID, 
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',

  plugins: [
    structureTool(), 
    visionTool()
  ],

  schema: {
    types: schemaTypes,
  },
})