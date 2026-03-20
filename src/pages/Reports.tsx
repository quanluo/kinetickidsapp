import { Calendar, Dumbbell, Activity, Timer, Medal, Share, FileText, BarChart } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const radarData = [
  { subject: '心肺功能\n(85)', A: 85, fullMark: 100 },
  { subject: '灵敏协调\n(90)', A: 90, fullMark: 100 },
  { subject: '爆发力\n(88)', A: 88, fullMark: 100 },
  { subject: '平衡能力\n(95)', A: 95, fullMark: 100 },
];

const renderCustomTick = (props: any) => {
  const { payload, x, y, textAnchor } = props;
  const lines = payload.value.split('\n');
  return (
    <text x={x} y={y} textAnchor={textAnchor} fill="#3b6447" fontSize={12} fontWeight="bold">
      <tspan x={x} dy={lines.length > 1 ? "-0.2em" : "0"}>{lines[0]}</tspan>
      {lines.length > 1 && <tspan x={x} dy="1.2em">{lines[1]}</tspan>}
    </text>
  );
};

export function Reports() {
  return (
    <div className="space-y-8">
      {/* Student Profile Hero */}
      <section className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-8 flex flex-col md:flex-row items-center gap-8 shadow-sm">
        <div className="relative z-10 w-32 h-32 md:w-40 md:h-40 shrink-0">
          <div className="absolute inset-0 bg-primary-container rounded-full rotate-12 scale-110 opacity-50"></div>
          <img src="https://picsum.photos/seed/zoe/200/200" alt="Zoe" className="w-full h-full object-cover rounded-full border-4 border-white shadow-lg relative z-10" referrerPolicy="no-referrer" />
        </div>
        <div className="flex-grow text-center md:text-left space-y-2 relative z-10">
          <div className="flex flex-col md:flex-row md:items-baseline gap-4 justify-center md:justify-start">
            <h2 className="text-4xl font-black text-primary tracking-tight">Zoe</h2>
            <span className="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-sm font-bold w-max mx-auto md:mx-0">8 岁</span>
          </div>
          <p className="text-on-surface-variant font-medium text-lg italic opacity-80">"坚持不懈，探索体能巅峰"</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
            <div className="flex items-center gap-2 text-primary font-medium">
              <Calendar size={16} />
              <span>加入时间: 2023.09</span>
            </div>
            <div className="flex items-center gap-2 text-primary font-medium">
              <Dumbbell size={16} />
              <span>累计训练: 48 课时</span>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-primary-container rounded-full blur-3xl opacity-30"></div>
      </section>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container rounded-xl p-6 flex flex-col justify-between min-h-[160px] shadow-sm">
          <div className="flex justify-between items-start">
            <Activity className="text-primary" size={28} />
            <span className="text-xs font-bold text-primary tracking-widest uppercase">柔韧性</span>
          </div>
          <div>
            <div className="text-5xl font-black text-primary mb-1">92<span className="text-lg ml-1">分</span></div>
            <div className="h-1.5 w-full bg-white/50 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-[92%]"></div>
            </div>
          </div>
        </div>
        
        <div className="bg-primary text-on-primary rounded-xl p-6 flex flex-col justify-between min-h-[160px] shadow-lg shadow-primary/20">
          <div className="flex justify-between items-start">
            <Dumbbell size={28} />
            <span className="text-xs font-bold tracking-widest uppercase opacity-80">力量素质</span>
          </div>
          <div>
            <div className="text-5xl font-black mb-1">85<span className="text-lg ml-1">分</span></div>
            <div className="h-1.5 w-full bg-on-primary/20 rounded-full overflow-hidden">
              <div className="h-full bg-on-primary w-[85%]"></div>
            </div>
          </div>
        </div>
        
        <div className="bg-surface-container rounded-xl p-6 flex flex-col justify-between min-h-[160px] shadow-sm">
          <div className="flex justify-between items-start">
            <Timer className="text-primary" size={28} />
            <span className="text-xs font-bold text-primary tracking-widest uppercase">耐力水平</span>
          </div>
          <div>
            <div className="text-5xl font-black text-primary mb-1">78<span className="text-lg ml-1">分</span></div>
            <div className="h-1.5 w-full bg-white/50 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-[78%]"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 6-Month Trajectory Chart (Mock Visual) */}
        <div className="bg-surface-container-lowest rounded-xl p-8 relative overflow-hidden shadow-sm">
          <div className="flex justify-between items-end mb-8 relative z-10">
            <div>
              <h3 className="text-xl font-bold text-primary">6个月体能轨迹</h3>
              <p className="text-sm text-on-surface-variant">综合评分趋势 (1月 - 6月)</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-primary rounded-full"></span>
              <span className="text-xs font-bold">Zoe</span>
              <span className="w-3 h-3 bg-secondary-container rounded-full ml-2"></span>
              <span className="text-xs font-bold text-on-surface-variant">同龄平均</span>
            </div>
          </div>
          <div className="relative w-full h-40 mt-12">
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 600 100">
              <defs>
                <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#006b1b" stopOpacity="0.2"></stop>
                  <stop offset="100%" stopColor="#006b1b" stopOpacity="0"></stop>
                </linearGradient>
              </defs>
              <path d="M0,80 Q100,75 200,78 T400,72 T600,75" fill="none" stroke="#acecbb" strokeDasharray="5,5" strokeWidth="2"></path>
              <path d="M0,90 L100,75 L200,60 L300,55 L400,30 L500,20 L600,15" fill="none" stroke="#006b1b" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4"></path>
              <path d="M0,90 L100,75 L200,60 L300,55 L400,30 L500,20 L600,15 L600,100 L0,100 Z" fill="url(#chartGradient)"></path>
              <circle cx="0" cy="90" fill="#006b1b" r="4"></circle>
              <circle cx="100" cy="75" fill="#006b1b" r="4"></circle>
              <circle cx="200" cy="60" fill="#006b1b" r="4"></circle>
              <circle cx="300" cy="55" fill="#006b1b" r="4"></circle>
              <circle cx="400" cy="30" fill="#006b1b" r="4"></circle>
              <circle cx="500" cy="20" fill="#006b1b" r="4"></circle>
              <circle className="shadow-lg" cx="600" cy="15" fill="#006b1b" r="6"></circle>
            </svg>
            <div className="flex justify-between mt-6 text-[10px] font-bold text-on-surface-variant/50 tracking-tighter">
              <span>1月</span><span>2月</span><span>3月</span><span>4月</span><span>5月</span><span>6月</span>
            </div>
          </div>
        </div>

        {/* Physical Fitness Radar Chart */}
        <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm flex flex-col">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h3 className="text-xl font-bold text-primary">体适能评估</h3>
              <p className="text-sm text-on-surface-variant">各项能力均衡度分析</p>
            </div>
            <Activity className="text-primary/40" size={32} />
          </div>
          <div className="flex-1 min-h-[200px] w-full -mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="60%" data={radarData}>
                <PolarGrid stroke="#acecbb" />
                <PolarAngleAxis dataKey="subject" tick={renderCustomTick} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar 
                  name="Zoe" 
                  dataKey="A" 
                  stroke="#006b1b" 
                  strokeWidth={2} 
                  fill="#006b1b" 
                  fillOpacity={0.4} 
                  dot={{ r: 4, fill: '#006b1b' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Coach's Playbook Notes */}
        <div className="bg-surface-container-high rounded-xl p-8 space-y-4 shadow-sm">
          <div className="flex items-center gap-3 text-primary">
            <FileText size={24} />
            <h3 className="font-bold">教练训练手册</h3>
          </div>
          <div className="space-y-4">
            <div className="bg-white/40 p-4 rounded-lg">
              <span className="text-[10px] font-bold text-primary block mb-1">重点强化</span>
              <p className="text-sm leading-relaxed text-on-surface-variant">下肢力量与爆发力表现显著，需加强背部稳定性训练。</p>
            </div>
            <div className="bg-white/40 p-4 rounded-lg">
              <span className="text-[10px] font-bold text-primary block mb-1">建议饮食</span>
              <p className="text-sm leading-relaxed text-on-surface-variant">训练后增加优质蛋白质摄入，促进肌肉纤维修复。</p>
            </div>
            <div className="bg-white/40 p-4 rounded-lg border-l-4 border-primary">
              <span className="text-[10px] font-bold text-primary block mb-1">下阶段目标</span>
              <p className="text-sm font-bold text-on-surface">通过L3级柔韧性进阶测试</p>
            </div>
          </div>
        </div>

        {/* Recent Highlights */}
        <div className="bg-surface-container-lowest rounded-xl p-6 border border-primary/5 shadow-sm">
          <h4 className="text-lg font-bold text-primary mb-6 flex items-center gap-2">
            <Medal size={24} />
            高光时刻
          </h4>
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 bg-primary-container rounded-lg flex items-center justify-center shrink-0">
                <Timer className="text-primary" size={24} />
              </div>
              <div>
                <p className="font-bold text-sm">50米冲刺纪录突破</p>
                <p className="text-xs text-on-surface-variant">跑出了 9.2s 的个人最好成绩</p>
                <span className="text-[10px] text-primary/60 mt-1 block">2天前</span>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 bg-secondary-container rounded-lg flex items-center justify-center shrink-0">
                <Medal className="text-secondary" size={24} />
              </div>
              <div>
                <p className="font-bold text-sm">获得“小小马拉松”奖章</p>
                <p className="text-xs text-on-surface-variant">在5公里耐力跑中表现出色</p>
                <span className="text-[10px] text-primary/60 mt-1 block">上周</span>
              </div>
            </div>
          </div>
          <button className="w-full mt-8 py-3 bg-primary text-on-primary rounded-lg font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary-dim transition-colors">
            分享给家长 <Share size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
