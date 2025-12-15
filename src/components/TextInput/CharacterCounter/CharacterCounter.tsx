import React, { useState, useCallback, useMemo } from 'react'
import { CharacterCounterProps, TextStats } from '../../types'
import { TextInput } from '../TextInput/TextInput'
import { StatsDisplay } from '../StatsDisplay/StatsDisplay'

export const CharacterCounter: React.FC<CharacterCounterProps> = ({
  minWords = 25,
  maxWords = 100,
  targetReadingTime
}) => {
  const [text, setText] = useState('');

  const calculateStats = useCallback((inputText: string): TextStats => {
    const characterCount = inputText.length;

        // Calculate word count (split by whitespace and filter empty strings)
    const words = inputText.trim().split(/\s+/).filter(word => word.length > 0);
    const wordCount = inputText.trim() === '' ? 0 : words.length;
    
    // Calculate reading time (average reading speed: 200 words per minute)
    const readingTime = wordCount / 200;
    
    return {
      characterCount,
      wordCount,
      readingTime
    };
  }, []);

  const stats = useMemo(() => calculateStats(text), [text, calculateStats]);

  const handleTextChange = useCallback((newText: string) => {
    setText(newText);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Character Counter
          </h1>
          <p className="text-gray-600">
            Track your writing progress in real-time
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <TextInput
              onTextChange={handleTextChange}
              placeholder="Start typing your content here..."
              initialValue={text}
            />
          </div>

          <StatsDisplay
            stats={stats}
            showReadingTime={true}
            minWords={minWords}
            maxWords={maxWords}
          />

          {targetReadingTime && stats.readingTime > 0 && (
            <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">
                  Target Reading Time: {targetReadingTime} minutes
                </span>
                <span className={`text-sm font-bold ${
                  stats.readingTime <= targetReadingTime 
                    ? 'text-green-600' 
                    : 'text-red-600'
                }`}>
                  {stats.readingTime <= targetReadingTime 
                    ? '✓ On target' 
                    : `${(stats.readingTime - targetReadingTime).toFixed(1)} min over`}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};