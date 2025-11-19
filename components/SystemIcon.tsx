import React from 'react';
import { Activity, Brain, Bone, Wind, Utensils, Droplet, Shield, Zap } from 'lucide-react';
import { SystemType } from '../types';

interface SystemIconProps {
  system: SystemType;
  className?: string;
}

export const SystemIcon: React.FC<SystemIconProps> = ({ system, className = "w-5 h-5" }) => {
  switch (system) {
    case SystemType.CIRCULATORY: return <Activity className={className} />;
    case SystemType.NERVOUS: return <Brain className={className} />;
    case SystemType.SKELETAL: return <Bone className={className} />;
    case SystemType.RESPIRATORY: return <Wind className={className} />;
    case SystemType.DIGESTIVE: return <Utensils className={className} />;
    case SystemType.ENDOCRINE: return <Zap className={className} />;
    case SystemType.IMMUNE: return <Shield className={className} />;
    default: return <Droplet className={className} />;
  }
};