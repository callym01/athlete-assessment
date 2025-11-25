import React, { useState } from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';
import { Activity, Award, Target, User, Dumbbell, Heart } from 'lucide-react';

const benchmarkData = {
  "backSquat": {
    "male": { 
      "18-54": { "p10": 110, "p25": 135, "p50": 160, "p75": 185, "p90": 210 }, 
      "55-59": { "p10": 90, "p25": 115, "p50": 145, "p75": 175, "p90": 200 }, 
      "60-64": { "p10": 80, "p25": 100, "p50": 130, "p75": 160, "p90": 190 }, 
      "65+": { "p10": 67, "p25": 90, "p50": 129, "p75": 164, "p90": 198 }
    },
    "female": { 
      "18-54": { "p10": 70, "p25": 85, "p50": 105, "p75": 125, "p90": 145 }, 
      "55-59": { "p10": 65, "p25": 80, "p50": 100, "p75": 115, "p90": 135 }, 
      "60-64": { "p10": 50, "p25": 65, "p50": 85, "p75": 105, "p90": 120 }, 
      "65+": { "p10": 35, "p25": 55, "p50": 72, "p75": 95, "p90": 118 }
    }
  },
  "frontSquat": {
    "male": { 
      "18-54": { "p10": 85, "p25": 105, "p50": 125, "p75": 145, "p90": 170 }, 
      "55-59": { "p10": 70, "p25": 90, "p50": 115, "p75": 135, "p90": 160 }, 
      "60-64": { "p10": 60, "p25": 80, "p50": 100, "p75": 125, "p90": 145 }, 
      "65+": { "p10": 47, "p25": 70, "p50": 104, "p75": 134, "p90": 162 }
    },
    "female": { 
      "18-54": { "p10": 55, "p25": 70, "p50": 85, "p75": 100, "p90": 120 }, 
      "55-59": { "p10": 50, "p25": 60, "p50": 75, "p75": 90, "p90": 110 }, 
      "60-64": { "p10": 40, "p25": 50, "p50": 65, "p75": 80, "p90": 100 }, 
      "65+": { "p10": 30, "p25": 45, "p50": 62, "p75": 83, "p90": 108 }
    }
  },
  "deadlift": {
    "male": { 
      "18-54": { "p10": 130, "p25": 160, "p50": 190, "p75": 220, "p90": 240 }, 
      "55-59": { "p10": 105, "p25": 135, "p50": 165, "p75": 195, "p90": 220 }, 
      "60-64": { "p10": 90, "p25": 115, "p50": 145, "p75": 175, "p90": 200 }, 
      "65+": { "p10": 67, "p25": 100, "p50": 154, "p75": 185, "p90": 200 }
    },
    "female": { 
      "18-54": { "p10": 85, "p25": 110, "p50": 135, "p75": 160, "p90": 185 }, 
      "55-59": { "p10": 70, "p25": 95, "p50": 120, "p75": 140, "p90": 165 }, 
      "60-64": { "p10": 50, "p25": 75, "p50": 100, "p75": 125, "p90": 145 }, 
      "65+": { "p10": 37, "p25": 67, "p50": 87, "p75": 115, "p90": 140 }
    }
  },
  "strictPress": {
    "male": { 
      "18-54": { "p10": 40, "p25": 55, "p50": 70, "p75": 85, "p90": 100 }, 
      "55-59": { "p10": 35, "p25": 45, "p50": 60, "p75": 75, "p90": 90 }, 
      "60-64": { "p10": 30, "p25": 40, "p50": 50, "p75": 65, "p90": 80 }, 
      "65+": { "p10": 25, "p25": 35, "p50": 48, "p75": 64, "p90": 82 }
    },
    "female": { 
      "18-54": { "p10": 25, "p25": 35, "p50": 45, "p75": 55, "p90": 65 }, 
      "55-59": { "p10": 20, "p25": 30, "p50": 40, "p75": 50, "p90": 60 }, 
      "60-64": { "p10": 15, "p25": 25, "p50": 35, "p75": 45, "p90": 55 }, 
      "65+": { "p10": 10, "p25": 20, "p50": 32, "p75": 44, "p90": 58 }
    }
  },
  "cleanJerk": {
    "male": { 
      "18-54": { "p10": 70, "p25": 90, "p50": 115, "p75": 140, "p90": 165 }, 
      "55-59": { "p10": 60, "p25": 80, "p50": 100, "p75": 120, "p90": 145 }, 
      "60-64": { "p10": 45, "p25": 65, "p50": 85, "p75": 105, "p90": 125 }, 
      "65+": { "p10": 36, "p25": 55, "p50": 78, "p75": 105, "p90": 128 }
    },
    "female": { 
      "18-54": { "p10": 45, "p25": 60, "p50": 77, "p75": 95, "p90": 115 }, 
      "55-59": { "p10": 40, "p25": 50, "p50": 65, "p75": 80, "p90": 100 }, 
      "60-64": { "p10": 30, "p25": 40, "p50": 50, "p75": 65, "p90": 85 }, 
      "65+": { "p10": 25, "p25": 35, "p50": 44, "p75": 56, "p90": 75 }
    }
  },
  "snatch": {
    "male": { 
      "18-54": { "p10": 50, "p25": 70, "p50": 90, "p75": 110, "p90": 130 }, 
      "55-59": { "p10": 40, "p25": 55, "p50": 75, "p75": 95, "p90": 115 }, 
      "60-64": { "p10": 35, "p25": 50, "p50": 65, "p75": 85, "p90": 105 }, 
      "65+": { "p10": 30, "p25": 40, "p50": 60, "p75": 80, "p90": 100 }
    },
    "female": { 
      "18-54": { "p10": 30, "p25": 45, "p50": 60, "p75": 75, "p90": 90 }, 
      "55-59": { "p10": 25, "p25": 35, "p50": 50, "p75": 65, "p90": 80 }, 
      "60-64": { "p10": 20, "p25": 30, "p50": 40, "p75": 55, "p90": 70 }, 
      "65+": { "p10": 15, "p25": 25, "p50": 39, "p75": 54, "p90": 70 }
    }
  },
  "overheadSquat": {
    "male": { 
      "18-54": { "p10": 50, "p25": 70, "p50": 90, "p75": 110, "p90": 135 }, 
      "55-59": { "p10": 40, "p25": 60, "p50": 80, "p75": 100, "p90": 120 }, 
      "60-64": { "p10": 35, "p25": 50, "p50": 70, "p75": 90, "p90": 110 }, 
      "65+": { "p10": 30, "p25": 45, "p50": 66, "p75": 87, "p90": 109 }
    },
    "female": { 
      "18-54": { "p10": 35, "p25": 50, "p50": 65, "p75": 80, "p90": 95 }, 
      "55-59": { "p10": 30, "p25": 45, "p50": 60, "p75": 75, "p90": 90 }, 
      "60-64": { "p10": 25, "p25": 35, "p50": 50, "p75": 65, "p90": 80 }, 
      "65+": { "p10": 20, "p25": 30, "p50": 48, "p75": 64, "p90": 83 }
    }
  },
  "grace": {
    "male": { "All Ages": { "p10": 90, "p20": 114, "p30": 135, "p40": 155, "p50": 180, "p60": 208, "p70": 245, "p80": 297, "p90": 370 }},
    "female": { "All Ages": { "p10": 120, "p20": 144, "p30": 168, "p40": 191, "p50": 213, "p60": 239, "p70": 272, "p80": 314, "p90": 360 }}
  },
  "isabel": {
    "male": { "All Ages": { "p0": 300, "p25": 165, "p50": 120, "p75": 90, "p90": 70 }},
    "female": { "All Ages": { "p0": 360, "p25": 210, "p50": 150, "p75": 115, "p90": 95 }}
  },
  "tenTouchGo": {
    "male": { "All Ages": { "p0": 40, "p25": 60, "p50": 75, "p75": 90, "p90": 105 }},
    "female": { "All Ages": { "p0": 20, "p25": 35, "p50": 45, "p75": 55, "p90": 65 }}
  },
  "dt": {
    "male": { "All Ages": { "p0": 1200, "p25": 720, "p50": 600, "p75": 480, "p90": 420 }},
    "female": { "All Ages": { "p0": 1500, "p25": 840, "p50": 720, "p75": 600, "p90": 480 }}
  },
  "ringDips": {
    "male": { "All Ages": { "p0": 0, "p25": 4, "p50": 10, "p75": 18, "p90": 25 }},
    "female": { "All Ages": { "p0": 0, "p25": 1, "p50": 5, "p75": 10, "p90": 15 }}
  },
  "toesToBar": {
    "male": { "All Ages": { "p0": 0, "p25": 8, "p50": 15, "p75": 22, "p90": 30 }},
    "female": { "All Ages": { "p0": 0, "p25": 5, "p50": 10, "p75": 15, "p90": 20 }}
  },
  "strictPullups": {
    "male": { 
      "18-49": { "p10": 5, "p25": 10, "p50": 15, "p75": 20, "p90": 25 }, 
      "50-54": { "p10": 4, "p25": 8, "p50": 12, "p75": 16, "p90": 20 }, 
      "55-59": { "p10": 3, "p25": 6, "p50": 10, "p75": 13, "p90": 17 }, 
      "60-64": { "p10": 2, "p25": 5, "p50": 8, "p75": 11, "p90": 15 }, 
      "65+": { "p10": 1, "p25": 4, "p50": 7, "p75": 10, "p90": 13 }
    },
    "female": { 
      "18-44": { "p10": 1, "p25": 3, "p50": 6, "p75": 9, "p90": 12 }, 
      "45-49": { "p10": 1, "p25": 3, "p50": 5, "p75": 8, "p90": 11 }, 
      "50-54": { "p10": 1, "p25": 2, "p50": 4, "p75": 7, "p90": 10 }, 
      "55-59": { "p10": 0, "p25": 2, "p50": 3, "p75": 6, "p90": 9 }, 
      "60-64": { "p10": 0, "p25": 1, "p50": 3, "p75": 5, "p90": 8 }, 
      "65+": { "p10": 0, "p25": 1, "p50": 2, "p75": 4, "p90": 7 }
    }
  },
  "hspu": {
    "male": { "All Ages": { "p10": 0, "p25": 3, "p50": 8, "p75": 15, "p90": 22 }},
    "female": { "All Ages": { "p10": 0, "p25": 1, "p50": 4, "p75": 8, "p90": 12 }}
  },
  "barMU": {
    "male": { "All Ages": { "p10": 0, "p50": 5, "p75": 12, "p90": 20 }},
    "female": { "All Ages": { "p10": 0, "p50": 3, "p75": 7, "p90": 12 }}
  },
  "ringMU": {
    "male": { "All Ages": { "p10": 0, "p50": 4, "p90": 15 }},
    "female": { "All Ages": { "p10": 0, "p50": 2, "p90": 9 }}
  },
  "row500": {
    "male": { "All Ages": { "p10": 110, "p25": 105, "p50": 100, "p75": 92, "p90": 85 }},
    "female": { "All Ages": { "p10": 132, "p25": 120, "p50": 120, "p75": 110, "p90": 102 }}
  },
  "row2k": {
    "male": { "All Ages": { "p25": 510, "p50": 460, "p75": 420, "p90": 390 }},
    "female": { "All Ages": { "p25": 600, "p50": 540, "p75": 480, "p90": 440 }}
  },
  "fran": {
    "male": { "All Ages": { "p10": 150, "p25": 180, "p50": 240, "p75": 330, "p90": 420 }},
    "female": { "All Ages": { "p10": 180, "p25": 210, "p50": 270, "p75": 360, "p90": 480 }}
  },
  "karen": {
    "male": { "All Ages": { "p0": 900, "p25": 420, "p50": 360, "p75": 300, "p90": 240 }},
    "female": { "All Ages": { "p0": 1000, "p25": 480, "p50": 420, "p75": 360, "p90": 300 }}
  },
  "run400": {
    "male": { "All Ages": { "p0": 140, "p25": 95, "p50": 85, "p75": 75, "p90": 65 }},
    "female": { "All Ages": { "p0": 165, "p25": 120, "p50": 105, "p75": 95, "p90": 80 }}
  },
  "run1k": {
    "male": { "All Ages": { "p0": 420, "p25": 260, "p50": 230, "p75": 210, "p90": 185 }},
    "female": { "All Ages": { "p0": 480, "p25": 300, "p50": 260, "p75": 230, "p90": 210 }}
  },
  "run5k": {
    "male": { "All Ages": { "p0": 2100, "p25": 1650, "p50": 1500, "p75": 1350, "p90": 1200 }},
    "female": { "All Ages": { "p0": 2400, "p25": 1920, "p50": 1740, "p75": 1620, "p90": 1500 }}
  },
  "helen": {
    "male": { "All Ages": { "p10": 480, "p25": 540, "p50": 600, "p75": 660, "p90": 720 }},
    "female": { "All Ages": { "p10": 540, "p25": 600, "p50": 660, "p75": 720, "p90": 780 }}
  },
  "nancy": {
    "male": { "All Ages": { "p0": 1020, "p25": 900, "p50": 780, "p75": 720, "p90": 660 }},
    "female": { "All Ages": { "p0": 1140, "p25": 1020, "p50": 900, "p75": 810, "p90": 720 }}
  }
};

const TimeInput = ({ name, value, onChange, placeholder = "0:00" }) => {
  const handleInput = (e) => {
    let val = e.target.value;
    val = val.replace(/[^\d:]/g, '');
    
    if (val.length === 1 && parseInt(val) > 5) {
      val = '0:' + val;
    } else if (val.length === 2 && !val.includes(':')) {
      val = val + ':';
    }
    
    const parts = val.split(':');
    if (parts.length > 2) {
      val = parts[0] + ':' + parts[1];
    }
    if (parts[1] && parts[1].length > 2) {
      val = parts[0] + ':' + parts[1].substring(0, 2);
    }
    
    onChange(name, val);
  };

  return (
    <input
      type="text"
      name={name}
      value={value}
      onChange={handleInput}
      onWheel={(e) => e.target.blur()}
      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
      placeholder={placeholder}
    />
  );
};

export default function FunctionalAthleteDevelopment() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    age: '', gender: '', height: '', weight: '', bodyComp: '', experience: '',
    backSquat: '', frontSquat: '', deadlift: '', strictPress: '', cleanJerk: '', snatch: '', overheadSquat: '',
    grace: '', isabel: '', tenTouchGo: '', dt: '',
    ringDips: '', toesToBar: '', hspu: '', strictPullups: '', barMU: '', ringMU: '',
    row500: '', row2k: '', fran: '', karen: '', run400: '', run1k: '',
    run5k: '', helen: '', nancy: ''
  });
  
  const [results, setResults] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState(null);

  const bodyCompOptions = [
    { value: 'shredded', label: 'Shredded', icon: '💪', desc: 'Very low body fat' },
    { value: 'sculpted', label: 'Sculpted', icon: '🏋️', desc: 'Athletic, defined' },
    { value: 'lean', label: 'Lean', icon: '🏃', desc: 'Healthy weight' },
    { value: 'overweight', label: 'Overweight', icon: '💤', desc: 'Above ideal' },
    { value: 'very_overweight', label: 'Very Overweight', icon: '⚠️', desc: 'Significantly above' }
  ];

  const getAgeGroup = (age) => {
    if (age >= 65) return '65+';
    if (age >= 60) return '60-64';
    if (age >= 55) return '55-59';
    if (age >= 50) return '50-54';
    if (age >= 45) return '45-49';
    if (age >= 18) return '18-54';
    return '18-49';
  };

  const getPullupsAgeGroup = (age, gender) => {
    if (gender === 'male') {
      if (age >= 65) return '65+';
      if (age >= 60) return '60-64';
      if (age >= 55) return '55-59';
      if (age >= 50) return '50-54';
      return '18-49';
    } else {
      if (age >= 65) return '65+';
      if (age >= 60) return '60-64';
      if (age >= 55) return '55-59';
      if (age >= 50) return '50-54';
      if (age >= 45) return '45-49';
      return '18-44';
    }
  };

  const parseTimeToSeconds = (timeStr) => {
    if (!timeStr || timeStr === '') return null;
    if (!timeStr.includes(':')) {
      const val = parseFloat(timeStr);
      return isNaN(val) ? null : val;
    }
    const parts = timeStr.split(':');
    if (parts.length !== 2) return null;
    const minutes = parseInt(parts[0]) || 0;
    const seconds = parseInt(parts[1]) || 0;
    return minutes * 60 + seconds;
  };

  const interpolatePercentile = (value, benchmarks, isLowerBetter = false) => {
    const percentiles = Object.keys(benchmarks).map(k => parseInt(k.replace('p', ''))).sort((a, b) => a - b);
    
    if (isLowerBetter) {
      // Check if this is inverse data (p10 = best time) or normal data (p90 = best time)
      const minP = percentiles[0];
      const maxP = percentiles[percentiles.length - 1];
      const isInverseData = benchmarks[`p${minP}`] < benchmarks[`p${maxP}`];
      
      if (isInverseData) {
        // Data like Grace/Fran/Helen: p10=fast time, p90=slow time
        // Convert to performance percentile
        if (value <= benchmarks[`p${minP}`]) return 100 - minP;
        if (value >= benchmarks[`p${maxP}`]) return 100 - maxP;
        
        for (let i = 0; i < percentiles.length - 1; i++) {
          const lower = percentiles[i];
          const upper = percentiles[i + 1];
          const lowerVal = benchmarks[`p${lower}`];
          const upperVal = benchmarks[`p${upper}`];
          
          if (value >= lowerVal && value <= upperVal) {
            const ratio = (value - lowerVal) / (upperVal - lowerVal);
            const dataPercentile = lower + ratio * (upper - lower);
            return 100 - dataPercentile;
          }
        }
      } else {
        // Data like Nancy/5km: p0=slow time, p90=fast time (already performance percentiles)
        if (value >= benchmarks[`p${minP}`]) return minP;
        if (value <= benchmarks[`p${maxP}`]) return maxP;
        
        for (let i = 0; i < percentiles.length - 1; i++) {
          const lower = percentiles[i];
          const upper = percentiles[i + 1];
          const lowerVal = benchmarks[`p${lower}`];
          const upperVal = benchmarks[`p${upper}`];
          
          if (value <= lowerVal && value >= upperVal) {
            const ratio = (value - upperVal) / (lowerVal - upperVal);
            return upper + ratio * (lower - upper);
          }
        }
      }
    } else {
      if (value <= benchmarks[`p${percentiles[0]}`]) return percentiles[0];
      if (value >= benchmarks[`p${percentiles[percentiles.length - 1]}`]) return percentiles[percentiles.length - 1];
      
      for (let i = 0; i < percentiles.length - 1; i++) {
        const lower = percentiles[i];
        const upper = percentiles[i + 1];
        const lowerVal = benchmarks[`p${lower}`];
        const upperVal = benchmarks[`p${upper}`];
        
        if (value >= lowerVal && value <= upperVal) {
          const ratio = (value - lowerVal) / (upperVal - lowerVal);
          return lower + ratio * (upper - lower);
        }
      }
    }
    return 50;
  };

  const calculatePercentile = (metric, value, gender, age) => {
    if (!value || value === '') return null;
    
    let val = value;
    if (typeof value === 'string' && value.includes(':')) {
      val = parseTimeToSeconds(value);
    } else {
      val = parseFloat(value);
    }
    
    if (isNaN(val) || val === null) return null;
    
    const data = benchmarkData[metric];
    if (!data || !data[gender]) return null;
    
    let ageGroup = 'All Ages';
    if (metric === 'strictPullups') {
      ageGroup = getPullupsAgeGroup(age, gender);
    } else if (['backSquat', 'frontSquat', 'deadlift', 'strictPress', 'cleanJerk', 'snatch', 'overheadSquat'].includes(metric)) {
      ageGroup = getAgeGroup(age);
    }
    
    const benchmarks = data[gender][ageGroup];
    if (!benchmarks) return null;
    
    const isLowerBetter = ['grace', 'isabel', 'dt', 'fran', 'karen', 'helen', 'nancy', 'run400', 'run1k', 'run5k', 'row500', 'row2k'].includes(metric);
    
    return interpolatePercentile(val, benchmarks, isLowerBetter);
  };

  const getClassification = (percentile) => {
    if (percentile >= 86) return 'Elite - International';
    if (percentile >= 75) return 'Elite - Regional';
    if (percentile >= 65) return 'Pro';
    if (percentile >= 50) return 'Advanced';
    if (percentile >= 25) return 'Intermediate';
    return 'Novice';
  };

  const handleSubmit = () => {
    const age = parseInt(formData.age) || 25;
    
    const strengthScores = [];
    const strengthEnduranceScores = [];
    const gymnasticsScores = [];
    const anaerobicScores = [];
    const aerobicScores = [];
    const mixedModalityScores = [];
    
    ['backSquat', 'frontSquat', 'deadlift', 'strictPress', 'cleanJerk', 'snatch', 'overheadSquat'].forEach(metric => {
      if (formData[metric]) {
        const p = calculatePercentile(metric, formData[metric], formData.gender, age);
        if (p) strengthScores.push({ metric, score: p });
      }
    });
    
    ['grace', 'isabel', 'tenTouchGo', 'dt'].forEach(metric => {
      if (formData[metric]) {
        const p = calculatePercentile(metric, formData[metric], formData.gender, age);
        if (p) strengthEnduranceScores.push({ metric, score: p });
      }
    });
    
    ['ringDips', 'toesToBar', 'hspu', 'strictPullups', 'barMU', 'ringMU'].forEach(metric => {
      if (formData[metric]) {
        const p = calculatePercentile(metric, formData[metric], formData.gender, age);
        if (p) gymnasticsScores.push({ metric, score: p });
      }
    });
    
    ['row500', 'fran', 'run400', 'run1k'].forEach(metric => {
      if (formData[metric]) {
        const p = calculatePercentile(metric, formData[metric], formData.gender, age);
        if (p) anaerobicScores.push({ metric, score: p });
      }
    });
    
    ['run5k', 'row2k', 'karen'].forEach(metric => {
      if (formData[metric]) {
        const p = calculatePercentile(metric, formData[metric], formData.gender, age);
        if (p) aerobicScores.push({ metric, score: p });
      }
    });

    ['helen', 'nancy'].forEach(metric => {
      if (formData[metric]) {
        const p = calculatePercentile(metric, formData[metric], formData.gender, age);
        if (p) mixedModalityScores.push({ metric, score: p });
      }
    });

    const avgStrength = strengthScores.length > 0 ? strengthScores.reduce((sum, s) => sum + s.score, 0) / strengthScores.length : 50;
    const avgStrengthEndurance = strengthEnduranceScores.length > 0 ? strengthEnduranceScores.reduce((sum, s) => sum + s.score, 0) / strengthEnduranceScores.length : 50;
    const avgGymnastics = gymnasticsScores.length > 0 ? gymnasticsScores.reduce((sum, s) => sum + s.score, 0) / gymnasticsScores.length : 50;
    const avgAnaerobic = anaerobicScores.length > 0 ? anaerobicScores.reduce((sum, s) => sum + s.score, 0) / anaerobicScores.length : 50;
    const avgAerobic = aerobicScores.length > 0 ? aerobicScores.reduce((sum, s) => sum + s.score, 0) / aerobicScores.length : 50;
    const avgMixedModality = mixedModalityScores.length > 0 ? mixedModalityScores.reduce((sum, s) => sum + s.score, 0) / mixedModalityScores.length : 50;

    const overall = (avgStrength + avgStrengthEndurance + avgGymnastics + avgAnaerobic + avgAerobic + avgMixedModality) / 6;
    
    const calculateFitnessAge = (percentile) => {
      if (percentile >= 90) return Math.max(20, age - 10);
      if (percentile >= 75) return Math.max(20, age - 5);
      if (percentile >= 60) return age;
      if (percentile >= 40) return age + 5;
      if (percentile >= 25) return age + 10;
      return age + 15;
    };

    const fitnessAge = calculateFitnessAge(overall);
    const overallClassification = getClassification(overall);

    // Calculate nutrition assessment
    const height = parseFloat(formData.height) || 0;
    const weight = parseFloat(formData.weight) || 0;
    const bmi = height > 0 ? (weight / ((height / 100) ** 2)) : 0;
    
    let nutritionAssessment = '';
    if (bmi > 0 && formData.bodyComp) {
      const bodyComp = formData.bodyComp;
      
      if (bodyComp === 'shredded' || bodyComp === 'sculpted') {
        if (overall >= 65) {
          nutritionAssessment = 'Your body composition and performance suggest your nutrition is well-optimized for athletic performance.';
        } else {
          nutritionAssessment = 'Your body composition looks good, but there may be opportunity to adjust nutrition to support improved performance metrics.';
        }
      } else if (bodyComp === 'lean') {
        if (overall >= 50) {
          nutritionAssessment = 'Your nutrition appears to be supporting your training well. Consider whether slight adjustments could unlock additional performance gains.';
        } else {
          nutritionAssessment = 'Your body composition is healthy, but optimizing nutrition could help improve performance outcomes across categories.';
        }
      } else if (bodyComp === 'overweight' || bodyComp === 'very_overweight') {
        nutritionAssessment = 'Body composition may be limiting your performance potential. Focusing on nutrition alongside training could yield significant improvements in all categories, particularly gymnastics and aerobic capacity.';
      }
    }

    const allScores = [
      { category: 'Strength', score: avgStrength, classification: getClassification(avgStrength) },
      { category: 'Strength Endurance', score: avgStrengthEndurance, classification: getClassification(avgStrengthEndurance) },
      { category: 'Gymnastics Capacity', score: avgGymnastics, classification: getClassification(avgGymnastics) },
      { category: 'Anaerobic/Power', score: avgAnaerobic, classification: getClassification(avgAnaerobic) },
      { category: 'Cardiovascular Endurance', score: avgAerobic, classification: getClassification(avgAerobic) },
      { category: 'Mixed Modality', score: avgMixedModality, classification: getClassification(avgMixedModality) }
    ].sort((a, b) => b.score - a.score);

    let athleteType = 'Balanced';
    const powerScore = (avgStrength + avgGymnastics) / 2;
    const enduranceScore = (avgStrengthEndurance + avgAerobic + avgAnaerobic) / 3;
    
    if (powerScore > enduranceScore + 10) {
      athleteType = 'Power-Dominant';
    } else if (enduranceScore > powerScore + 10) {
      athleteType = 'Endurance-Dominant';
    }

    const weakest = allScores.slice(-2);
    let profileStatement = `Based on the data you provided and the benchmark data available, you're a ${overallClassification}, ${athleteType.toLowerCase()} athlete. `;
    
    if (weakest[0].score < 40 || weakest[1].score < 40) {
      profileStatement += `The biggest holes in your game are ${weakest[1].category.toLowerCase()} and ${weakest[0].category.toLowerCase()}.`;
    } else if (weakest[0].score < 55) {
      profileStatement += `Your ${weakest[1].category.toLowerCase()} and ${weakest[0].category.toLowerCase()} could use some attention to become truly elite.`;
    } else {
      profileStatement += `Your profile is strong across the board, with minor opportunities in ${weakest[1].category.toLowerCase()} and ${weakest[0].category.toLowerCase()}.`;
    }

    // Add training age context
    let trainingAgeStatement = '';
    const experience = formData.experience;
    if (experience === '0-6 months') {
      trainingAgeStatement = ' As someone relatively new to training, you can expect rapid improvements and adaptations across all areas. This is an exciting phase where consistent training will yield noticeable gains week to week.';
    } else if (experience === '6-18 months') {
      trainingAgeStatement = ' With your current training age, you\'re still in a phase of rapid development. You should continue to see steady improvements across most categories with focused training.';
    } else if (experience === '18 months - 5 years') {
      trainingAgeStatement = ' At this stage of your training journey, improvements will come more gradually and require more targeted, consistent effort. Progress is still very achievable, but patience and smart programming become increasingly important.';
    } else if (experience === '5+ years') {
      trainingAgeStatement = ' As a veteran athlete, you know that meaningful improvements take considerable time and focused effort. Small gains in weak areas can still yield significant performance benefits, but progress requires patience and highly specific training interventions.';
    }
    
    profileStatement += trainingAgeStatement;

    setResults({
      overall: Math.round(overall),
      overallClassification,
      ageGroupPercentile: Math.round(overall),
      fitnessAge: Math.round(fitnessAge),
      categoryScores: {
        strength: Math.round(avgStrength),
        strengthEndurance: Math.round(avgStrengthEndurance),
        gymnastics: Math.round(avgGymnastics),
        anaerobic: Math.round(avgAnaerobic),
        aerobic: Math.round(avgAerobic),
        mixedModality: Math.round(avgMixedModality)
      },
      categoryClassifications: {
        strength: getClassification(avgStrength),
        strengthEndurance: getClassification(avgStrengthEndurance),
        gymnastics: getClassification(avgGymnastics),
        anaerobic: getClassification(avgAnaerobic),
        aerobic: getClassification(avgAerobic),
        mixedModality: getClassification(avgMixedModality)
      },
      athleteType,
      profileStatement,
      nutritionAssessment,
      strengths: allScores.slice(0, 2),
      weaknesses: allScores.slice(-2),
      detailedScores: {
        strength: strengthScores,
        strengthEndurance: strengthEnduranceScores,
        gymnastics: gymnasticsScores,
        anaerobic: anaerobicScores,
        aerobic: aerobicScores,
        mixedModality: mixedModalityScores
      }
    });
  };

  const getNextLevelTarget = (metric, currentValue, gender, age) => {
    if (!currentValue || currentValue === '') return null;
    
    const data = benchmarkData[metric];
    if (!data || !data[gender]) return null;
    
    let ageGroup = 'All Ages';
    if (metric === 'strictPullups') {
      ageGroup = getPullupsAgeGroup(age, gender);
    } else if (['backSquat', 'frontSquat', 'deadlift', 'strictPress', 'cleanJerk', 'snatch', 'overheadSquat'].includes(metric)) {
      ageGroup = getAgeGroup(age);
    }
    
    const benchmarks = data[gender][ageGroup];
    if (!benchmarks) return null;
    
    const currentPercentile = calculatePercentile(metric, currentValue, gender, age);
    if (!currentPercentile) return null;
    
    // Determine next level thresholds
    let nextLevel = null;
    let targetPercentile = null;
    
    if (currentPercentile < 25) {
      nextLevel = 'Intermediate';
      targetPercentile = 25;
    } else if (currentPercentile < 50) {
      nextLevel = 'Advanced';
      targetPercentile = 50;
    } else if (currentPercentile < 65) {
      nextLevel = 'Pro';
      targetPercentile = 65;
    } else if (currentPercentile < 75) {
      nextLevel = 'Elite - Regional';
      targetPercentile = 75;
    } else if (currentPercentile < 86) {
      nextLevel = 'Elite - International';
      targetPercentile = 86;
    }
    
    if (!nextLevel) return null; // Already at top level
    
    // Find the target value for the next level
    const isLowerBetter = ['grace', 'isabel', 'dt', 'fran', 'karen', 'helen', 'nancy', 'run400', 'run1k', 'run5k', 'row500', 'row2k'].includes(metric);
    const percentiles = Object.keys(benchmarks).map(k => parseInt(k.replace('p', ''))).sort((a, b) => a - b);
    
    // Check if this is inverse data
    const minP = percentiles[0];
    const maxP = percentiles[percentiles.length - 1];
    const isInverseData = isLowerBetter && benchmarks[`p${minP}`] < benchmarks[`p${maxP}`];
    
    let targetValue = null;
    
    if (isLowerBetter && isInverseData) {
      // For inverse data (Grace, Fran, Helen): lower percentile number in data = higher performance
      const dataPercentile = 100 - targetPercentile;
      
      // Find closest percentiles and interpolate
      for (let i = 0; i < percentiles.length - 1; i++) {
        const lower = percentiles[i];
        const upper = percentiles[i + 1];
        
        if (dataPercentile >= lower && dataPercentile <= upper) {
          const lowerVal = benchmarks[`p${lower}`];
          const upperVal = benchmarks[`p${upper}`];
          const ratio = (dataPercentile - lower) / (upper - lower);
          targetValue = lowerVal + ratio * (upperVal - lowerVal);
          break;
        }
      }
    } else if (isLowerBetter) {
      // For normal lower-is-better data (Nancy, 5km)
      for (let i = 0; i < percentiles.length - 1; i++) {
        const lower = percentiles[i];
        const upper = percentiles[i + 1];
        
        if (targetPercentile >= lower && targetPercentile <= upper) {
          const lowerVal = benchmarks[`p${lower}`];
          const upperVal = benchmarks[`p${upper}`];
          const ratio = (targetPercentile - lower) / (upper - lower);
          targetValue = lowerVal + ratio * (upperVal - lowerVal);
          break;
        }
      }
    } else {
      // For higher-is-better data (weights, reps)
      for (let i = 0; i < percentiles.length - 1; i++) {
        const lower = percentiles[i];
        const upper = percentiles[i + 1];
        
        if (targetPercentile >= lower && targetPercentile <= upper) {
          const lowerVal = benchmarks[`p${lower}`];
          const upperVal = benchmarks[`p${upper}`];
          const ratio = (targetPercentile - lower) / (upper - lower);
          targetValue = lowerVal + ratio * (upperVal - lowerVal);
          break;
        }
      }
    }
    
    if (!targetValue) return null;
    
    return {
      level: nextLevel,
      value: targetValue,
      isTime: metric.includes('grace') || metric.includes('isabel') || metric.includes('dt') || 
              metric.includes('fran') || metric.includes('karen') || metric.includes('helen') || 
              metric.includes('nancy') || metric.includes('run') || metric.includes('row'),
      isReps: metric.includes('Pullups') || metric.includes('hspu') || metric.includes('Dips') || 
              metric.includes('toesToBar') || metric.includes('MU')
    };
  };

  const formatTargetValue = (target) => {
    if (!target) return '';
    
    if (target.isTime) {
      const minutes = Math.floor(target.value / 60);
      const seconds = Math.round(target.value % 60);
      return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    } else if (target.isReps) {
      return `${Math.round(target.value)} reps`;
    } else {
      return `${Math.round(target.value)}kg`;
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleTimeChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  if (results) {
    const getRadarData = () => {      
      return [
        { category: 'Strength', score: Math.min(100, results.categoryScores.strength) },
        { category: 'Strength End.', score: Math.min(100, results.categoryScores.strengthEndurance) },
        { category: 'Gymnastics', score: Math.min(100, results.categoryScores.gymnastics) },
        { category: 'Anaerobic', score: Math.min(100, results.categoryScores.anaerobic) },
        { category: 'Cardio', score: Math.min(100, results.categoryScores.aerobic) },
        { category: 'Mixed', score: Math.min(100, results.categoryScores.mixedModality) }
      ];
    };

    const radarData = getRadarData();

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <Award className="w-16 h-16 mx-auto text-blue-400 mb-4" />
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Your Athlete Profile</h1>
            <p className="text-slate-300">Functional Athlete Development Assessment</p>
          </div>
          
          <div className="grid grid-cols-1 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-center shadow-lg">
              <Award className="w-12 h-12 mx-auto text-white mb-3" />
              <h3 className="text-slate-100 text-sm mb-2">Overall Classification</h3>
              <p className="text-4xl font-bold text-white">{results.overallClassification}</p>
              <p className="text-slate-100 text-sm mt-1">{results.overall}th percentile vs CrossFit population</p>
            </div>
          </div>
          
          <div className="bg-slate-800 rounded-lg p-6 shadow-lg mb-8">
            <h3 className="text-xl font-semibold text-white mb-6">Performance Across Categories</h3>
            <div className="space-y-4">
              {[
                { key: 'strength', label: 'Strength', score: results.categoryScores.strength, color: 'bg-blue-500' },
                { key: 'strengthEndurance', label: 'Strength Endurance', score: results.categoryScores.strengthEndurance, color: 'bg-purple-500' },
                { key: 'gymnastics', label: 'Gymnastics', score: results.categoryScores.gymnastics, color: 'bg-pink-500' },
                { key: 'anaerobic', label: 'Anaerobic', score: results.categoryScores.anaerobic, color: 'bg-yellow-500' },
                { key: 'aerobic', label: 'Cardiovascular Endurance', score: results.categoryScores.aerobic, color: 'bg-green-500' },
                { key: 'mixedModality', label: 'Mixed Modality', score: results.categoryScores.mixedModality, color: 'bg-orange-500' }
              ].map(cat => {
                // Calculate the height at the end of the progress bar based on percentile
                // 0% = 0% narrowing (48px), 100% = 37.5% narrowing (12px)
                const narrowingPercent = (cat.score / 100) * 37.5;
                
                return (
                  <div key={cat.key}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white font-medium">{cat.label}</span>
                      <span className="text-slate-300 text-sm">{cat.score}th percentile</span>
                    </div>
                    <div className="relative" style={{ height: '48px' }}>
                      {/* Funnel-shaped background track - very narrow on the right */}
                      <div 
                        className="absolute inset-0 bg-slate-700"
                        style={{ 
                          clipPath: 'polygon(0 0, 100% 37.5%, 100% 62.5%, 0 100%)',
                          borderRadius: '0.5rem'
                        }}
                      />
                      
                      {/* Funnel-shaped progress bar that follows the funnel */}
                      <div 
                        className={`absolute inset-0 ${cat.color} transition-all duration-500`}
                        style={{ 
                          width: `${cat.score}%`,
                          clipPath: `polygon(0 0, 100% ${narrowingPercent}%, 100% ${100 - narrowingPercent}%, 0 100%)`,
                          borderRadius: '0.5rem 0 0 0.5rem'
                        }}
                      />
                      
                      {/* Classification label */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="text-white text-xs font-semibold drop-shadow-lg">
                          {results.categoryClassifications[cat.key]}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="bg-slate-800 rounded-lg p-6 shadow-lg mb-8">
            <h3 className="text-xl font-semibold text-white mb-4">Athlete Profile Comparison</h3>
            <div className="text-center mb-4">
              <p className="text-slate-400 text-sm">Your percentile vs CrossFit population:</p>
              <p className="text-4xl font-bold text-blue-400">{results.overall}th</p>
            </div>
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#374151" />
                <PolarAngleAxis dataKey="category" stroke="#9CA3AF" />
                <PolarRadiusAxis stroke="#9CA3AF" domain={[0, 100]} />
                <Radar name="Score" dataKey="score" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-lg p-6 mb-8 shadow-lg">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
              <User className="w-5 h-5 mr-2" />
              Your Athlete Profile
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <p className="text-lg text-white font-medium">{results.athleteType}</p>
              </div>
              <div className="mt-4 p-4 bg-slate-700/50 rounded-lg">
                <p className="text-slate-200 leading-relaxed">{results.profileStatement}</p>
              </div>
              {results.nutritionAssessment && (
                <div className="mt-4 p-4 bg-blue-900/30 border border-blue-500/30 rounded-lg">
                  <h4 className="text-blue-300 font-semibold mb-2 flex items-center">
                    <span className="mr-2">🍽️</span>
                    Nutrition Assessment
                  </h4>
                  <p className="text-slate-200 leading-relaxed">{results.nutritionAssessment}</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 mb-8 shadow-lg">
            <h3 className="text-xl font-semibold text-white mb-4">Category Breakdown</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { key: 'strength', label: 'Strength', icon: '💪' },
                { key: 'strengthEndurance', label: 'Strength Endurance', icon: '🔥' },
                { key: 'gymnastics', label: 'Gymnastics Capacity', icon: '🤸' },
                { key: 'anaerobic', label: 'Anaerobic/Power', icon: '⚡' },
                { key: 'aerobic', label: 'Cardiovascular Endurance', icon: '🏃' },
                { key: 'mixedModality', label: 'Mixed Modality', icon: '🎯' }
              ].map(cat => (
                <div key={cat.key}>
                  <button
                    onClick={() => setExpandedCategory(expandedCategory === cat.key ? null : cat.key)}
                    className="w-full bg-slate-700 hover:bg-slate-600 rounded-lg p-4 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{cat.icon}</span>
                        <h4 className="text-white font-semibold text-sm">{cat.label}</h4>
                      </div>
                      <span className="text-slate-400 text-xl">{expandedCategory === cat.key ? '−' : '+'}</span>
                    </div>
                    <p className="text-blue-400 font-bold text-xl text-left">{results.categoryClassifications[cat.key]}</p>
                    <p className="text-slate-400 text-sm text-left">{results.categoryScores[cat.key]}th percentile</p>
                  </button>
                  
                  {expandedCategory === cat.key && results.detailedScores[cat.key].length > 0 && (
                    <div className="mt-2 bg-slate-700/50 rounded-lg p-4 space-y-2">
                      {results.detailedScores[cat.key].map(item => {
                        const target = getNextLevelTarget(item.metric, formData[item.metric], formData.gender, parseInt(formData.age));
                        
                        return (
                          <div key={item.metric} className="py-2 border-b border-slate-600 last:border-0">
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300 text-sm capitalize">
                                {item.metric.replace(/([A-Z])/g, ' $1').trim()}
                              </span>
                              <span className="text-blue-400 font-semibold">{Math.round(item.score)}th</span>
                            </div>
                            {target && (
                              <div className="mt-1 text-xs text-slate-400">
                                Target for {target.level}: <span className="text-emerald-400 font-medium">{formatTargetValue(target)}</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-slate-800 rounded-lg p-6 mb-6 shadow-lg">
            <h3 className="text-xl font-semibold text-white mb-4">Key Training Focus Areas</h3>
            <div className="space-y-4 text-slate-300">
              {results.athleteType.includes('Power-Dominant') && (
                <div>
                  <p className="mb-2 font-semibold text-blue-400">Recommended Focus:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong>Aerobic Development:</strong> Building your engine will unlock your full potential</li>
                    <li><strong>Pacing Strategies:</strong> Learning to meter your efforts in longer workouts</li>
                    <li><strong>Volume Tolerance:</strong> Gradually increasing training capacity</li>
                    <li><strong>Work Capacity:</strong> Improving ability to sustain moderate intensity</li>
                  </ul>
                </div>
              )}
              {results.athleteType.includes('Endurance-Dominant') && (
                <div>
                  <p className="mb-2 font-semibold text-blue-400">Recommended Focus:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong>Maximal Strength:</strong> Building raw strength to improve power output</li>
                    <li><strong>Olympic Lifting:</strong> Developing explosive power and speed</li>
                    <li><strong>Gymnastics Skills:</strong> Strength-based movements under fatigue</li>
                    <li><strong>Power Development:</strong> Rate of force development and explosive capacity</li>
                  </ul>
                </div>
              )}
              {results.athleteType.includes('Balanced') && (
                <div>
                  <p className="mb-2 font-semibold text-blue-400">Recommended Focus:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong>Targeted Weaknesses:</strong> Address the specific gaps identified in your profile</li>
                    <li><strong>Consistent Progress:</strong> Maintain development across all domains</li>
                    <li><strong>Sport-Specific Skills:</strong> Refine technique and efficiency</li>
                    <li><strong>Competition Readiness:</strong> Prepare for varied, unpredictable challenges</li>
                  </ul>
                </div>
              )}
              
              <div className="mt-6 p-6 bg-gradient-to-br from-blue-900/40 to-purple-900/40 border-2 border-blue-500/30 rounded-lg">
                <h4 className="font-bold text-blue-300 text-lg mb-3">Ready to Take Your Training to the Next Level?</h4>
                <p className="text-slate-200 mb-4 leading-relaxed">
                  This assessment has identified your current strengths and key areas for improvement. To develop a personalized training plan that addresses your specific needs and goals, I'd like to invite you to schedule a consultation.
                </p>
                <p className="text-slate-200 mb-4 leading-relaxed">In our session, we'll:</p>
                <ul className="list-disc list-inside space-y-2 mb-4 text-slate-200">
                  <li>Dive deeper into your assessment results</li>
                  <li>Discuss your training history and goals</li>
                  <li>Create a customized programming strategy</li>
                  <li>Establish clear milestones and progressions</li>
                </ul>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="mailto:your@email.com?subject=Athlete Assessment Follow-Up" className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold py-3 px-6 rounded-lg transition-all text-center">
                    📧 Email to Schedule
                  </a>
                  <a href="https://calendly.com/yourlink" target="_blank" rel="noopener noreferrer" className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold py-3 px-6 rounded-lg transition-all text-center">
                    📅 Book a Call
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <button onClick={() => { setResults(null); setStep(1); setExpandedCategory(null); }} className="w-full bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 rounded-lg transition-colors">
            Take Another Assessment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <Activity className="w-16 h-16 mx-auto text-blue-400 mb-4" />
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">Functional Athlete Development</h1>
          <p className="text-lg text-slate-300">Identify your strengths and weaknesses relative to others</p>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {[1, 2, 3, 4, 5, 6].map(s => (
              <div key={s} className={`flex-1 h-2 mx-1 rounded ${s <= step ? 'bg-blue-500' : 'bg-slate-700'}`} />
            ))}
          </div>
          <p className="text-center text-slate-400 text-sm">Step {step} of 6</p>
        </div>
        
        <div className="bg-slate-800 rounded-lg p-6 md:p-8 shadow-xl">
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <User className="w-6 h-6 mr-2" />
                Basic Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Age</label>
                  <input type="number" name="age" value={formData.age} onChange={handleChange} onWheel={(e) => e.target.blur()} className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g., 28" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Height (cm)</label>
                  <input type="number" name="height" value={formData.height} onChange={handleChange} onWheel={(e) => e.target.blur()} className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g., 175" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Weight (kg)</label>
                  <input type="number" name="weight" value={formData.weight} onChange={handleChange} onWheel={(e) => e.target.blur()} className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g., 75" />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-slate-300 mb-3">Body Composition</label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {bodyCompOptions.map(option => (
                    <button key={option.value} type="button" onClick={() => setFormData({...formData, bodyComp: option.value})} className={`p-4 rounded-lg border-2 transition-all ${formData.bodyComp === option.value ? 'border-blue-500 bg-blue-500/20' : 'border-slate-600 bg-slate-700 hover:border-slate-500'}`}>
                      <div className="text-3xl mb-2">{option.icon}</div>
                      <div className="text-white font-medium text-sm">{option.label}</div>
                      <div className="text-slate-400 text-xs mt-1">{option.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-slate-300 mb-2">How long have you been training for?</label>
                <select name="experience" value={formData.experience} onChange={handleChange} className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Select</option>
                  <option value="0-6 months">0-6 months</option>
                  <option value="6-18 months">6 months - 18 months</option>
                  <option value="18 months - 5 years">18 months - 5 years</option>
                  <option value="5+ years">5+ years</option>
                </select>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Dumbbell className="w-6 h-6 mr-2" />
                Strength Metrics
              </h2>
              <p className="text-slate-400 text-sm mb-6">Enter your 1-rep max for each lift (in kg). Leave blank if unknown.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: 'backSquat', label: 'Back Squat' },
                  { name: 'frontSquat', label: 'Front Squat' },
                  { name: 'deadlift', label: 'Deadlift' },
                  { name: 'strictPress', label: 'Strict Press' },
                  { name: 'cleanJerk', label: 'Clean & Jerk' },
                  { name: 'snatch', label: 'Snatch' },
                  { name: 'overheadSquat', label: 'Overhead Squat' }
                ].map(field => (
                  <div key={field.name}>
                    <label className="block text-sm font-medium text-slate-300 mb-2">{field.label}</label>
                    <input type="number" name={field.name} value={formData[field.name]} onChange={handleChange} onWheel={(e) => e.target.blur()} className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="kg" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Activity className="w-6 h-6 mr-2" />
                Strength Endurance & Benchmark WODs
              </h2>
              <div className="mb-4 p-3 bg-blue-900/30 border border-blue-500/30 rounded-lg">
                <p className="text-blue-300 text-sm">
                  <strong>Note:</strong> All benchmark WODs should be performed as prescribed (RX). If you haven't completed them RX, please leave blank.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Grace (30 C&J @ 60/43kg) - RX</label>
                  <TimeInput name="grace" value={formData.grace} onChange={handleTimeChange} placeholder="0:00" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Isabel (30 Snatches @ 60/43kg) - RX</label>
                  <TimeInput name="isabel" value={formData.isabel} onChange={handleTimeChange} placeholder="0:00" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">10 Touch-and-Go Ground-to-Overhead (kg)</label>
                  <input type="number" name="tenTouchGo" value={formData.tenTouchGo} onChange={handleChange} onWheel={(e) => e.target.blur()} className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="kg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">DT (5 RFT) - RX</label>
                  <TimeInput name="dt" value={formData.dt} onChange={handleTimeChange} placeholder="0:00" />
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Activity className="w-6 h-6 mr-2" />
                Anaerobic/Power Capacity
              </h2>
              <p className="text-slate-400 text-sm mb-6">Enter times in MM:SS format.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">500m Row</label>
                  <TimeInput name="row500" value={formData.row500} onChange={handleTimeChange} placeholder="0:00" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">2km Row</label>
                  <TimeInput name="row2k" value={formData.row2k} onChange={handleTimeChange} placeholder="0:00" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Fran - RX</label>
                  <TimeInput name="fran" value={formData.fran} onChange={handleTimeChange} placeholder="0:00" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Karen (150 Wall Balls) - RX</label>
                  <TimeInput name="karen" value={formData.karen} onChange={handleTimeChange} placeholder="0:00" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">400m Run</label>
                  <TimeInput name="run400" value={formData.run400} onChange={handleTimeChange} placeholder="0:00" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">1km Run</label>
                  <TimeInput name="run1k" value={formData.run1k} onChange={handleTimeChange} placeholder="0:00" />
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Target className="w-6 h-6 mr-2" />
                Gymnastics Capacity
              </h2>
              <p className="text-slate-400 text-sm mb-6">Enter your max unbroken reps.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: 'strictPullups', label: 'Strict Pull-ups' },
                  { name: 'hspu', label: 'Strict HSPU' },
                  { name: 'ringDips', label: 'Ring Dips' },
                  { name: 'toesToBar', label: 'Toes-to-Bar' },
                  { name: 'barMU', label: 'Bar Muscle-ups' },
                  { name: 'ringMU', label: 'Ring Muscle-ups' }
                ].map(field => (
                  <div key={field.name}>
                    <label className="block text-sm font-medium text-slate-300 mb-2">{field.label}</label>
                    <input type="number" name={field.name} value={formData[field.name]} onChange={handleChange} onWheel={(e) => e.target.blur()} className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="reps" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 6 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Heart className="w-6 h-6 mr-2" />
                Aerobic Capacity
              </h2>
              <p className="text-slate-400 text-sm mb-6">Enter times in MM:SS format.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">5km Run</label>
                  <TimeInput name="run5k" value={formData.run5k} onChange={handleTimeChange} placeholder="00:00" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Helen (3 RFT) - RX</label>
                  <TimeInput name="helen" value={formData.helen} onChange={handleTimeChange} placeholder="00:00" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Nancy (5 RFT) - RX</label>
                  <TimeInput name="nancy" value={formData.nancy} onChange={handleTimeChange} placeholder="00:00" />
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-900/30 border border-blue-500/30 rounded-lg">
                <p className="text-blue-300 text-sm">
                  <strong>Ready to see your results!</strong> Click "Calculate Assessment" to discover your classification, strengths, and personalized training recommendations.
                </p>
              </div>
            </div>
          )}

          <div className="mt-8 flex gap-4">
            {step > 1 && (
              <button onClick={prevStep} className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 rounded-lg transition-colors">
                Previous
              </button>
            )}
            {step < 6 ? (
              <button onClick={nextStep} className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-colors">
                Next Step
              </button>
            ) : (
              <button onClick={handleSubmit} className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold py-3 rounded-lg transition-colors">
                Calculate Assessment
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 text-center text-slate-400 text-sm">
          <p>Your data helps us provide accurate comparisons.</p>
        </div>
      </div>
    </div>
  );
}