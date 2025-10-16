import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import clsx from 'clsx'

const KPICard = ({ 
  title, 
  value, 
  total, 
  icon: Icon, 
  color, 
  change, 
  changeType 
}) => {
  const colorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    orange: 'bg-orange-500',
    red: 'bg-red-500',
  }

  const iconColorClasses = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    purple: 'text-purple-600',
    orange: 'text-orange-600',
    red: 'text-red-600',
  }

  return (
    <div className="card">
      <div className="card-content">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className={clsx(
              'p-3 rounded-md',
              colorClasses[color] || 'bg-gray-500'
            )}>
              <Icon className="h-6 w-6 text-white" />
            </div>
          </div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-gray-500 truncate">
                {title}
              </dt>
              <dd className="flex items-baseline">
                <div className="text-2xl font-semibold text-gray-900">
                  {value}
                  {total && (
                    <span className="text-sm font-medium text-gray-500">
                      /{total}
                    </span>
                  )}
                </div>
                {change && (
                  <div className={clsx(
                    'ml-2 flex items-baseline text-sm font-semibold',
                    changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  )}>
                    {changeType === 'positive' ? (
                      <TrendingUp className="self-center flex-shrink-0 h-4 w-4" />
                    ) : (
                      <TrendingDown className="self-center flex-shrink-0 h-4 w-4" />
                    )}
                    <span className="sr-only">
                      {changeType === 'positive' ? 'Aumentó' : 'Disminuyó'} por
                    </span>
                    {change}
                  </div>
                )}
              </dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}

export default KPICard