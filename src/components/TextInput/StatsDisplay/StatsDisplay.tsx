import React from 'react';
import { TextStats } from '../../../types';

interface StatsDisplayProps {
  stats: TextStats;
  targetReadingTime?: number;
  showReadingTime?: boolean;
  minWords?: number;
  maxWords?: number;
}

export const StatsDisplay: React.FC<StatsDisplayProps> = ({ 
  stats, 
  targetReadingTime,
  showReadingTime = true,
  minWords,
  maxWords
}) => {
  const { characterCount, wordCount, readingTime } = stats;

  return (
    <div className="mt-4 grid grid-cols-3 gap-4">
      <div className="text-center p-4 bg-white rounded-lg shadow">
        <div className="text-3xl font-bold text-blue-600">
          {characterCount}
        </div>
        <div className="text-sm text-gray-600 mt-1">Characters</div>
      </div>

      <div className="text-center p-4 bg-white rounded-lg shadow">
        <div className="text-3xl font-bold text-green-600">
          {wordCount}
        </div>
        <div className="text-sm text-gray-600 mt-1">
          Words
          {minWords && maxWords && (
            <span className="block text-xs mt-1">
              (Target: {minWords}-{maxWords})
            </span>
          )}
        </div>
      </div>

      {showReadingTime && (
        <div className="text-center p-4 bg-white rounded-lg shadow">
          <div className="text-3xl font-bold text-purple-600">
            {readingTime.toFixed(1)}
          </div>
          <div className="text-sm text-gray-600 mt-1">
            Minutes to read
            {targetReadingTime && (
              <span className="block text-xs mt-1">
                (Target: {targetReadingTime} min)
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};