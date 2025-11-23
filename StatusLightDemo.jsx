import React, { useState } from 'react';
import { Zap, Wifi, Power, Wrench, AlertTriangle, Pause, CheckCircle, Download, Moon, Loader, Server } from 'lucide-react';

const StatusLightDemo = () => {
  const [activeState, setActiveState] = useState('initialization');

  // 定义自定义动画关键帧
  const customStyles = `
    @keyframes color-cycle {
      0%, 100% { background-color: #06b6d4; box-shadow: 0 0 40px rgba(6, 182, 212, 0.6); } /* Cyan-500 */
      50% { background-color: #6366f1; box-shadow: 0 0 40px rgba(99, 102, 241, 0.6); } /* Indigo-500 */
    }
  `;

  // 状态定义数据
  const states = {
    initialization: {
      id: 'initialization',
      label: '初始化',
      color: 'bg-cyan-500', // 按钮颜色
      shadow: 'shadow-cyan-500/50',
      icon: <Loader className="w-6 h-6 animate-spin" />,
      behavior: 'color-cycle', 
      desc: '青色与靛蓝交替呼吸。利用颜色平滑过渡表示系统正在进行自检和启动加载，无需环形灯效。',
      // 使用自定义的 color-cycle 动画
      lightClass: 'animate-[color-cycle_3s_ease-in-out_infinite]' 
    },
    offline_standby: {
      id: 'offline_standby',
      label: '离线待机',
      color: 'bg-slate-400',
      shadow: 'shadow-slate-400/50',
      icon: <Power className="w-6 h-6" />,
      behavior: 'static',
      desc: '灰色或暗白色常亮。表示设备已通电但未连接系统，处于闲置状态。',
      lightClass: 'bg-slate-400 opacity-50'
    },
    online_standby: {
      id: 'online_standby',
      label: '在线待机',
      color: 'bg-white',
      shadow: 'shadow-white/50',
      icon: <Server className="w-6 h-6" />,
      behavior: 'static-bright',
      desc: '亮白色常亮。设备已连接，随时可以接收任务。',
      lightClass: 'bg-white shadow-[0_0_20px_rgba(255,255,255,0.6)]'
    },
    ready: {
      id: 'ready',
      label: '加工就绪',
      color: 'bg-green-400',
      shadow: 'shadow-green-400/50',
      icon: <CheckCircle className="w-6 h-6" />,
      behavior: 'static',
      desc: '绿色常亮。任务已下发，材料已就位,等待启动指令。',
      lightClass: 'bg-green-500 shadow-[0_0_30px_rgba(34,197,94,0.6)]'
    },
    processing: {
      id: 'processing',
      label: '加工中',
      color: 'bg-green-500',
      shadow: 'shadow-green-500/50',
      icon: <Wrench className="w-6 h-6" />,
      behavior: 'breathing',
      desc: '绿色呼吸（渐明渐暗）。表示正在工作中，呼吸节奏代表设备运行平稳。',
      lightClass: 'bg-green-500 animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite] shadow-[0_0_40px_rgba(34,197,94,0.8)]'
    },
    paused: {
      id: 'paused',
      label: '加工暂停',
      color: 'bg-amber-400',
      shadow: 'shadow-amber-400/50',
      icon: <Pause className="w-6 h-6" />,
      behavior: 'slow-blink',
      desc: '黄色常亮或慢闪。表示工作未完成但被挂起，需要人工干预继续。',
      lightClass: 'bg-amber-500 animate-[pulse_1s_ease-in-out_infinite]'
    },
    ap_config: {
      id: 'ap_config',
      label: 'AP配网状态',
      color: 'bg-blue-600',
      shadow: 'shadow-blue-600/50',
      icon: <Wifi className="w-6 h-6" />,
      behavior: 'fast-blink',
      desc: '蓝色快速闪烁（0.5s间隔）。符合通用的WiFi/蓝牙配对指示习惯。',
      lightClass: 'bg-blue-600 animate-[ping_1s_cubic-bezier(0,0,0.2,1)_infinite]'
    },
    update: {
      id: 'update',
      label: '升级状态',
      color: 'bg-purple-500',
      shadow: 'shadow-purple-500/50',
      icon: <Download className="w-6 h-6" />,
      behavior: 'progress',
      desc: '紫色呼吸。紫色常用于特殊系统状态，区别于日常生产的颜色。',
      lightClass: 'bg-purple-500 animate-[pulse_3s_linear_infinite] shadow-[0_0_30px_rgba(168,85,247,0.6)]'
    },
    sleep: {
      id: 'sleep',
      label: '休眠状态',
      color: 'bg-slate-600',
      shadow: 'shadow-slate-600/50',
      icon: <Moon className="w-6 h-6" />,
      behavior: 'faint-breathe',
      desc: '微弱的暖白光或仅保留电源指示灯。低功耗表现。',
      lightClass: 'bg-amber-50 opacity-20 animate-[pulse_5s_ease-in-out_infinite]'
    },
    error: {
      id: 'error',
      label: '异常报警',
      color: 'bg-red-600',
      shadow: 'shadow-red-600/50',
      icon: <AlertTriangle className="w-6 h-6" />,
      behavior: 'strobe',
      desc: '红色急促闪烁（频闪）。最高优先级的视觉警报，提示立即处理。',
      lightClass: 'bg-red-600 animate-[ping_0.3s_cubic-bezier(0,0,0.2,1)_infinite] shadow-[0_0_50px_rgba(220,38,38,1)]'
    }
  };

  const current = states[activeState];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 p-6 font-sans flex flex-col items-center justify-center">
      <style>{customStyles}</style>
      
      <div className="max-w-4xl w-full bg-slate-800 rounded-3xl shadow-2xl overflow-hidden border border-slate-700">
        
        {/* 顶部展示区 */}
        <div className="relative h-80 bg-gradient-to-b from-slate-800 to-slate-900 flex items-center justify-center border-b border-slate-700">
          
          {/* 机器模拟背景 */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent pointer-events-none"></div>
          
          {/* 灯光容器 */}
          <div className="relative flex flex-col items-center justify-center gap-8 z-10">
            
            {/* 物理灯模拟 (去除环形灯概念，模拟一个发光实体) */}
            <div className="relative w-40 h-40 rounded-full bg-slate-950 border-4 border-slate-600 shadow-inner flex items-center justify-center">
              {/* 实际发光体 */}
              <div className={`w-32 h-32 rounded-full transition-all duration-500 ${current.lightClass}`}>
                 {/* 已移除特殊的初始化旋转 div，改为统一的 CSS 动画类 */}
              </div>
              
              {/* 玻璃质感反光罩 */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/10 to-transparent pointer-events-none"></div>
            </div>

            {/* 状态文字 */}
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold tracking-wider text-white drop-shadow-md">
                {current.label}
              </h2>
              <div className="flex items-center justify-center gap-2 text-slate-400 bg-slate-900/50 px-4 py-1 rounded-full text-sm">
                 {current.icon}
                 <span>{activeState.toUpperCase()}</span>
              </div>
            </div>

          </div>
        </div>

        {/* 解释区域 */}
        <div className="p-6 bg-slate-800/50 border-b border-slate-700">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">设计理念 & 灯光语言</h3>
          <p className="text-lg text-slate-200 leading-relaxed">
            {current.desc}
          </p>
        </div>

        {/* 控制面板 */}
        <div className="p-6 bg-slate-800">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">控制面板 - 状态切换</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {Object.values(states).map((state) => (
              <button
                key={state.id}
                onClick={() => setActiveState(state.id)}
                className={`
                  relative overflow-hidden p-3 rounded-xl border transition-all duration-200 flex flex-col items-center gap-2 group
                  ${activeState === state.id 
                    ? 'bg-slate-700 border-slate-500 ring-2 ring-slate-500 ring-offset-2 ring-offset-slate-800' 
                    : 'bg-slate-800 border-slate-700 hover:bg-slate-750 hover:border-slate-600'
                  }
                `}
              >
                <div className={`p-2 rounded-full ${state.color} bg-opacity-20 text-white group-hover:scale-110 transition-transform`}>
                  {React.cloneElement(state.icon, { className: "w-5 h-5" })}
                </div>
                <span className={`text-xs font-medium ${activeState === state.id ? 'text-white' : 'text-slate-400'}`}>
                  {state.label}
                </span>
                
                {/* 激活时的底部光条 */}
                {activeState === state.id && (
                  <div className={`absolute bottom-0 left-0 w-full h-1 ${state.color}`}></div>
                )}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default StatusLightDemo;

