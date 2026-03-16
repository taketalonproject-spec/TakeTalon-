'use client';

import React from 'react';
import CreatePostScreen from '@/components/CreatePostScreen';
import { useRouter } from 'next/navigation';

export default function CreatePostPage() {
  const router = useRouter();

  return (
    <CreatePostScreen 
      onBack={() => router.back()}
      onSuccess={() => router.push('/feed')}
    />
  );
}
