'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Image as ImageIcon, 
  Video, 
  Type, 
  LayoutGrid, 
  Send, 
  Plus,
  MoreHorizontal,
  Globe,
  ChevronDown,
  SlidersHorizontal,
  Maximize2,
  Minimize2,
  Square,
  RectangleHorizontal,
  RectangleVertical,
  Check
} from 'lucide-react';
import { Button } from '@/components/UI';
import Image from 'next/image';

interface CreatePostScreenProps {
  onBack?: () => void;
  onSuccess?: () => void;
}

const CreatePostScreen: React.FC<CreatePostScreenProps> = ({ onBack, onSuccess }) => {
  const [content, setContent] = useState('');
  const [mediaType, setMediaType] = useState<'none' | 'image' | 'video' | 'text'>('none');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [isCollage, setIsCollage] = useState(false);
  const [postOrientation, setPostOrientation] = useState<'horizontal' | 'vertical' | 'square'>('horizontal');
  const [isPosting, setIsPosting] = useState(false);
  const [showModification, setShowModification] = useState(false);
  const [filters, setFilters] = useState({
    brightness: 100,
    contrast: 100,
    saturate: 100,
    blur: 0,
  });
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      // Limit to 4 files
      const newFiles = files.slice(0, 4);
      setSelectedFiles(newFiles);
      
      // Revoke old URLs
      previewUrls.forEach(url => URL.revokeObjectURL(url));
      
      const urls = newFiles.map(file => URL.createObjectURL(file));
      setPreviewUrls(urls);
      
      if (newFiles[0].type.startsWith('image/')) {
        setMediaType('image');
        if (newFiles.length > 1) setIsCollage(true);
      } else if (newFiles[0].type.startsWith('video/')) {
        setMediaType('video');
        setSelectedFiles([newFiles[0]]); // Only 1 video
        setPreviewUrls([urls[0]]);
      }
    }
  };

  const triggerFileSelect = (type: 'image' | 'video') => {
    if (fileInputRef.current) {
      fileInputRef.current.accept = type === 'image' ? 'image/*' : 'video/*';
      fileInputRef.current.multiple = type === 'image';
      fileInputRef.current.click();
    }
  };

  const handlePost = () => {
    setIsPosting(true);
    setTimeout(() => {
      setIsPosting(false);
      onSuccess?.();
    }, 1500);
  };

  const removeMedia = () => {
    setMediaType('none');
    setSelectedFiles([]);
    previewUrls.forEach(url => URL.revokeObjectURL(url));
    setPreviewUrls([]);
    setShowModification(false);
    setIsCollage(false);
  };

  const resetFilters = () => {
    setFilters({
      brightness: 100,
      contrast: 100,
      saturate: 100,
      blur: 0,
    });
  };

  const filterStyle = {
    filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturate}%) blur(${filters.blur}px)`
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="flex flex-col h-full bg-bg"
    >
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        onChange={handleFileSelect}
      />
      {/* HEADER */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border/30">
        <button onClick={onBack} className="p-2 text-muted hover:text-text transition-colors">
          <X size={20} />
        </button>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-teal/10 rounded-full border border-teal/20">
          <Globe size={14} className="text-teal" />
          <span className="text-[10px] font-black text-teal uppercase tracking-widest">Public</span>
          <ChevronDown size={12} className="text-teal" />
        </div>
        <Button 
          variant="teal" 
          fullWidth={false}
          className="px-6 rounded-full h-9 text-xs"
          onClick={handlePost}
          isLoading={isPosting}
          disabled={!content && mediaType === 'none'}
        >
          Post
        </Button>
      </div>

      {/* INPUT AREA */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-6">
        <div className="flex gap-4 items-start mb-6">
          <div className="w-10 h-10 rounded-full bg-teal/10 border border-teal/30 flex items-center justify-center text-teal font-black">
            A
          </div>
          <textarea 
            placeholder="What's happening in your Talon?"
            className="flex-1 bg-transparent border-none outline-none resize-none text-lg text-text placeholder:text-muted min-h-[100px]"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        {/* MEDIA PREVIEW */}
        <AnimatePresence>
          {mediaType === 'image' && previewUrls.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative rounded-3xl overflow-hidden border border-border/50 mb-6 bg-black/5"
            >
              {/* Image Info Overlay */}
              <div className="absolute top-4 left-4 z-10 px-3 py-1.5 bg-black/60 backdrop-blur-xl rounded-xl text-[10px] font-bold text-white flex items-center gap-2 border border-white/10">
                <ImageIcon size={14} className="text-teal" />
                <span>{selectedFiles[0]?.name.split('.').pop()?.toUpperCase()} • {previewUrls.length} File(s)</span>
              </div>

              {/* Main Image View */}
              <div className={`grid ${isCollage && previewUrls.length > 1 ? (previewUrls.length === 2 ? 'grid-cols-2' : 'grid-cols-2') : 'grid-cols-1'} gap-1 transition-all duration-500`}>
                {previewUrls.map((url, idx) => (
                  <div 
                    key={idx}
                    className={`relative transition-all duration-500 ${
                      !isCollage ? (
                        postOrientation === 'horizontal' ? 'aspect-video' : 
                        postOrientation === 'vertical' ? 'aspect-[3/4]' : 
                        'aspect-square'
                      ) : (
                        previewUrls.length === 2 ? 'aspect-[3/4]' :
                        previewUrls.length === 3 ? (idx === 0 ? 'row-span-2 aspect-auto' : 'aspect-square') :
                        'aspect-square'
                      )
                    } ${isCollage && previewUrls.length === 3 && idx === 0 ? 'row-span-2' : ''}`}
                    style={filterStyle}
                  >
                    <Image src={url} alt={`Preview ${idx}`} fill className="object-cover" />
                  </div>
                ))}
              </div>

              {/* Remove Button */}
              <button 
                onClick={removeMedia}
                className="absolute top-4 right-4 w-10 h-10 rounded-2xl bg-black/60 backdrop-blur-xl flex items-center justify-center text-white z-10 border border-white/10 hover:bg-red-500 transition-colors"
              >
                <X size={20} />
              </button>
              
              {/* Modification Controls Overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-4 z-10">
                <AnimatePresence>
                  {showModification && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      className="bg-black/80 backdrop-blur-2xl p-5 rounded-3xl border border-white/10 shadow-2xl"
                    >
                      <div className="flex items-center justify-between mb-6">
                        <h4 className="text-xs font-black text-teal uppercase tracking-widest">Modification</h4>
                        <button onClick={resetFilters} className="text-[10px] font-bold text-white/60 hover:text-white">Reset All</button>
                      </div>
                      
                      <div className="space-y-5">
                        {Object.entries(filters).map(([key, value]) => (
                          <div key={key} className="space-y-2">
                            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-white/40">
                              <span>{key}</span>
                              <span className="text-teal">{value}{key === 'blur' ? 'px' : '%'}</span>
                            </div>
                            <input 
                              type="range" 
                              min={key === 'blur' ? 0 : 0} 
                              max={key === 'blur' ? 20 : 200} 
                              value={value}
                              onChange={(e) => setFilters(prev => ({ ...prev, [key]: parseInt(e.target.value) }))}
                              className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-teal"
                            />
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex justify-between items-center">
                  <div className="flex bg-black/60 backdrop-blur-xl p-1.5 rounded-2xl border border-white/10 shadow-xl">
                    <button 
                      onClick={() => setPostOrientation('horizontal')}
                      className={`p-2 rounded-xl transition-all ${postOrientation === 'horizontal' ? 'bg-teal text-black' : 'text-white/60'}`}
                      title="Horizontal"
                    >
                      <RectangleHorizontal size={18} />
                    </button>
                    <button 
                      onClick={() => setPostOrientation('vertical')}
                      className={`p-2 rounded-xl transition-all ${postOrientation === 'vertical' ? 'bg-teal text-black' : 'text-white/60'}`}
                      title="Vertical"
                    >
                      <RectangleVertical size={18} />
                    </button>
                    <button 
                      onClick={() => setPostOrientation('square')}
                      className={`p-2 rounded-xl transition-all ${postOrientation === 'square' ? 'bg-teal text-black' : 'text-white/60'}`}
                      title="Square"
                    >
                      <Square size={18} />
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <button 
                      onClick={() => setShowModification(!showModification)}
                      className={`w-12 h-12 rounded-2xl backdrop-blur-xl flex items-center justify-center border border-white/10 shadow-xl transition-all ${
                        showModification ? 'bg-teal text-black' : 'bg-black/60 text-white'
                      }`}
                    >
                      <SlidersHorizontal size={20} />
                    </button>
                    <button 
                      onClick={() => setIsCollage(!isCollage)}
                      className={`px-5 rounded-2xl backdrop-blur-xl flex items-center gap-3 text-xs font-black uppercase tracking-widest border border-white/10 shadow-xl transition-all ${
                        isCollage ? 'bg-teal text-black' : 'bg-black/60 text-white'
                      }`}
                    >
                      <LayoutGrid size={18} />
                      {isCollage ? 'Collage' : 'Single'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {mediaType === 'video' && previewUrls[0] && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative aspect-video rounded-3xl overflow-hidden border border-border/50 bg-black mb-6 flex items-center justify-center shadow-2xl"
            >
              <video src={previewUrls[0]} className="w-full h-full object-cover" controls />
              <button 
                onClick={removeMedia}
                className="absolute top-4 right-4 w-10 h-10 rounded-2xl bg-black/60 backdrop-blur-xl flex items-center justify-center text-white z-20 border border-white/10 hover:bg-red-500 transition-colors"
              >
                <X size={20} />
              </button>
              <div className="absolute bottom-4 left-4 px-4 py-2 bg-teal rounded-xl text-[10px] font-black text-black uppercase tracking-widest z-20 shadow-lg">
                Video Mode
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* TOOLBAR */}
      <div className="p-6 border-t border-border/30 bg-bg/80 backdrop-blur-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => triggerFileSelect('image')}
              className={`group flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${mediaType === 'image' ? 'bg-teal/10 text-teal border border-teal/20' : 'text-muted hover:bg-teal/5 hover:text-teal'}`}
            >
              <ImageIcon size={24} />
              <span className="text-xs font-bold hidden sm:block">Photo</span>
            </button>
            <button 
              onClick={() => triggerFileSelect('video')}
              className={`group flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${mediaType === 'video' ? 'bg-violet/10 text-violet border border-violet/20' : 'text-muted hover:bg-violet/5 hover:text-violet'}`}
            >
              <Video size={24} />
              <span className="text-xs font-bold hidden sm:block">Video</span>
            </button>
            <button 
              onClick={() => setMediaType('text')}
              className={`group flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${mediaType === 'text' ? 'bg-orange/10 text-orange border border-orange/20' : 'text-muted hover:bg-orange/5 hover:text-orange'}`}
            >
              <Type size={24} />
              <span className="text-xs font-bold hidden sm:block">Text</span>
            </button>
            <div className="w-[1px] h-8 bg-border/50 mx-2" />
            <button className="p-3 rounded-2xl text-muted hover:bg-white/5 hover:text-teal transition-all">
              <MoreHorizontal size={24} />
            </button>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end gap-1">
              <span className={`text-[10px] font-black uppercase tracking-widest ${content.length > 240 ? 'text-red-500' : 'text-muted'}`}>
                {content.length}/280
              </span>
              <div className="w-10 h-10 rounded-full border-2 border-border/30 flex items-center justify-center relative">
                <svg className="w-full h-full -rotate-90">
                  <circle
                    cx="20"
                    cy="20"
                    r="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-border/20"
                  />
                  <circle
                    cx="20"
                    cy="20"
                    r="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray={100}
                    strokeDashoffset={100 - (content.length / 280) * 100}
                    className={`${content.length > 240 ? 'text-red-500' : 'text-teal'} transition-all duration-300`}
                  />
                </svg>
                {content.length >= 280 && <Check size={12} className="absolute text-teal" />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CreatePostScreen;
