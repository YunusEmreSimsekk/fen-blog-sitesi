'use client'

import { NextStudio } from 'next-sanity/studio'
// 👇 DÜZELTME: 4 tane "../" yeterli
import config from '../../../../sanity.config' 

export default function StudioPage() {
  return <NextStudio config={config} />
}