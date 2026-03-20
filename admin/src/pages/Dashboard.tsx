import React, { useState, useEffect } from 'react';
import { adminApi } from '../api';
import { Users, BookOpen, GraduationCap, ArrowUpRight } from 'lucide-react';

export function Dashboard() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    adminApi.getDashboardSummary()
      .then(res => setData(res))
      .catch(console.error);
  }, []);

  const stats = [
    { label: '今日签到率', value: data ? `${data.checkInRate}%` : '-', icon: Users, color: 'text-primary' },
    { label: '待续费预警', value: data?.renewalAlertCount || 0, icon: ArrowUpRight, color: 'text-error' },
    { label: '今日出勤人数', value: data?.checkedIn || 0, icon: BookOpen, color: 'text-secondary' },
    { label: '今日请假/缺勤', value: data?.absent || 0, icon: GraduationCap, color: 'text-tertiary' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-on-background">工作台</h1>
        <p className="text-on-surface-variant mt-1">欢迎回来，以下是今天的运营摘要。</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/50">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <p className="text-sm font-bold text-on-surface-variant">{stat.label}</p>
                <h3 className="text-3xl font-black text-on-background">{stat.value}</h3>
              </div>
              <div className={`p-3 bg-surface-container rounded-xl ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/50 p-6">
        <h3 className="text-xl font-bold mb-4">今日排课</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant">
                <th className="py-3 font-semibold text-sm text-on-surface-variant">课程标题</th>
                <th className="py-3 font-semibold text-sm text-on-surface-variant">时间</th>
                <th className="py-3 font-semibold text-sm text-on-surface-variant">教练</th>
                <th className="py-3 font-semibold text-sm text-on-surface-variant">报名/容量</th>
                <th className="py-3 font-semibold text-sm text-on-surface-variant">场地</th>
              </tr>
            </thead>
            <tbody>
              {data?.todayClasses?.map((cls: any) => (
                <tr key={cls.id} className="border-b border-outline-variant/50 hover:bg-surface-container-low transition-colors">
                  <td className="py-4">
                    <div className="font-bold flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{backgroundColor: cls.color || '#0a5c15'}}></div>
                      {cls.title}
                    </div>
                  </td>
                  <td className="py-4 text-sm font-medium">{cls.start_time} - {cls.end_time}</td>
                  <td className="py-4 text-sm">{cls.coach_name}</td>
                  <td className="py-4 text-sm font-bold">
                    <span className="text-primary">{cls.enrolled_count}</span> / {cls.capacity}
                  </td>
                  <td className="py-4 text-sm text-on-surface-variant">{cls.location}</td>
                </tr>
              ))}
              {(!data?.todayClasses || data.todayClasses.length === 0) && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-on-surface-variant">今天暂无课程记录</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
