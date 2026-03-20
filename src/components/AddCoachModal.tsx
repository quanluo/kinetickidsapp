import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AddCoachModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddCoachModal({ isOpen, onClose }: AddCoachModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed bottom-0 left-0 right-0 md:top-1/2 md:left-1/2 md:right-auto md:bottom-auto md:-translate-x-1/2 md:-translate-y-1/2 bg-surface-container-lowest rounded-t-[2rem] md:rounded-[2rem] p-6 z-[70] w-full md:w-[400px] shadow-2xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-black text-on-surface">新增教练</h3>
              <button onClick={onClose} className="p-2 bg-surface-container rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
              <div>
                <label className="block text-sm font-bold text-on-surface-variant mb-1">教练姓名</label>
                <input type="text" className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary outline-none" placeholder="输入姓名" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-on-surface-variant mb-1">教龄 (年)</label>
                  <input type="number" className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary outline-none" placeholder="如: 5" required />
                </div>
                <div>
                  <label className="block text-sm font-bold text-on-surface-variant mb-1">职级</label>
                  <select className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary outline-none">
                    <option>初级教练</option>
                    <option>中级教练</option>
                    <option>高级教练</option>
                    <option>主教练</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-on-surface-variant mb-1">联系电话</label>
                <input type="tel" className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary outline-none" placeholder="输入手机号" required />
              </div>
              <div>
                <label className="block text-sm font-bold text-on-surface-variant mb-1">擅长专项 (逗号分隔)</label>
                <input type="text" className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary outline-none" placeholder="如: U10专项, 体态矫正" required />
              </div>
              
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl bg-surface-container-high text-on-surface font-bold active:scale-95 transition-transform">取消</button>
                <button type="submit" className="flex-1 py-3 rounded-xl bg-primary text-on-primary font-bold active:scale-95 transition-transform">保存</button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
