import React from 'react'

interface ProgressBarProps {
  current: number
  total: number
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  current,
  total
}) => {
  const percentage = total > 0
    ? Math.min(Math.max((current / total) * 100, 0), 100)
    : 0

  return (
    <div style={{ width: '100%', maxWidth: '500px', margin: '20px auto' }}>
      <div
        style={{
          height: '16px',
          backgroundColor: '#eee',
          borderRadius: '10px',
          overflow: 'hidden'
        }}
      >
        <div
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          style={{
            width: `${percentage}%`,
            height: '100%',
            backgroundColor: '#c71585',
            transition: 'width 0.3s ease'
          }}
        />
      </div>

      <p style={{ marginTop: '8px', textAlign: 'center' }}>
        {Math.round(percentage)}% выучено
      </p>
    </div>
  )
}
