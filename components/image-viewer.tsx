'use client'

import * as React from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ImageViewerProps {
  isOpen: boolean
  onClose: () => void
  imageUrl: string
  images: string[]
  currentIndex: number
  onIndexChange: (index: number) => void
  alt?: string
}

export function ImageViewer({ 
  isOpen, 
  onClose, 
  imageUrl, 
  images,
  currentIndex,
  onIndexChange,
  alt = 'Preview' 
}: ImageViewerProps) {
  if (!isOpen) return null

  const handlePrev = () => {
    const newIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1
    onIndexChange(newIndex)
  }

  const handleNext = () => {
    const newIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1
    onIndexChange(newIndex)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 text-white hover:text-gray-300 transition-colors"
        aria-label="Close"
      >
        <X className="h-8 w-8" />
      </button>
      
      {/* 上一张按钮 */}
      <button
        onClick={handlePrev}
        className="absolute left-4 p-3 bg-black/50 hover:bg-black/70 text-white rounded-full transition-all duration-300"
        aria-label="Previous image"
      >
        <ChevronLeft className="h-8 w-8" />
      </button>
      
      {/* 下一张按钮 */}
      <button
        onClick={handleNext}
        className="absolute right-4 p-3 bg-black/50 hover:bg-black/70 text-white rounded-full transition-all duration-300"
        aria-label="Next image"
      >
        <ChevronRight className="h-8 w-8" />
      </button>
      
      {/* 图片计数器 */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm">
        {currentIndex + 1} / {images.length}
      </div>
      
      <div className="max-w-6xl max-h-[90vh] px-4">
        <img
          src={imageUrl}
          alt={`${alt} ${currentIndex + 1}`}
          className="max-w-full max-h-[90vh] object-contain rounded-lg"
        />
      </div>
    </div>
  )
}