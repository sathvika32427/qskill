import React, { useMemo } from 'react';
import { ShieldCheck, ShieldAlert, Shield } from 'lucide-react';

export default function StrengthIndicator({ length, uppercase, lowercase, numbers, symbols }) {
  const strengthInfo = useMemo(() => {
    let checkedCount = 0;
    if (uppercase) checkedCount++;
    if (lowercase) checkedCount++;
    if (numbers) checkedCount++;
    if (symbols) checkedCount++;

    if (checkedCount === 0 || length < 6) {
      return {
        label: 'Very Weak',
        color: 'bg-rose-500',
        textColor: 'text-rose-500',
        width: 'w-1/4',
        icon: <ShieldAlert className="w-4 h-4 text-rose-500" />,
        bgLight: 'bg-rose-50'
      };
    }

    if (length < 10) {
      if (checkedCount <= 2) {
        return {
          label: 'Weak',
          color: 'bg-orange-500',
          textColor: 'text-orange-500',
          width: 'w-2/5',
          icon: <ShieldAlert className="w-4 h-4 text-orange-500" />,
          bgLight: 'bg-orange-50'
        };
      }
      return {
        label: 'Medium',
        color: 'bg-amber-500',
        textColor: 'text-amber-500',
        width: 'w-3/5',
        icon: <Shield className="w-4 h-4 text-amber-500" />,
        bgLight: 'bg-amber-50'
      };
    }

    // length >= 10
    if (checkedCount <= 1) {
      return {
        label: 'Weak',
        color: 'bg-orange-500',
        textColor: 'text-orange-500',
        width: 'w-2/5',
        icon: <ShieldAlert className="w-4 h-4 text-orange-500" />,
        bgLight: 'bg-orange-50'
      };
    } else if (checkedCount === 2) {
      return {
        label: 'Medium',
        color: 'bg-amber-500',
        textColor: 'text-amber-500',
        width: 'w-3/5',
        icon: <Shield className="w-4 h-4 text-amber-500" />,
        bgLight: 'bg-amber-50'
      };
    } else if (checkedCount === 3) {
      return {
        label: 'Strong',
        color: 'bg-emerald-500',
        textColor: 'text-emerald-600',
        width: 'w-4/5',
        icon: <ShieldCheck className="w-4 h-4 text-emerald-600" />,
        bgLight: 'bg-emerald-50'
      };
    } else {
      // 4 checked, length >= 10
      return {
        label: 'Very Strong',
        color: 'bg-indigo-600',
        textColor: 'text-indigo-600',
        width: 'w-full',
        icon: <ShieldCheck className="w-4 h-4 text-indigo-600" />,
        bgLight: 'bg-indigo-50'
      };
    }
  }, [length, uppercase, lowercase, numbers, symbols]);

  return (
    <div className="mt-4 p-3 rounded-xl border border-slate-100 bg-slate-50/50 transition-all duration-300">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">String Strength</span>
        <div className="flex items-center gap-1.5">
          {strengthInfo.icon}
          <span className={`text-xs font-bold ${strengthInfo.textColor}`}>{strengthInfo.label}</span>
        </div>
      </div>
      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
        <div className={`h-full ${strengthInfo.color} ${strengthInfo.width} transition-all duration-500 ease-out`} />
      </div>
    </div>
  );
}
