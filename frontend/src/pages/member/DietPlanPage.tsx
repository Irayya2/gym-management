import { useState } from 'react';
import { Card, Badge, Button } from '@/components/ui';
import { Apple, Droplets, Flame, Beef, Wheat, Egg, Plus, Minus, Coffee, Sun, Moon, UtensilsCrossed } from 'lucide-react';

// ── Daily Macro Targets ──────────────────────────────
const macros = {
  calories: { current: 1680, target: 2200, color: '#06b6d4' },
  protein: { current: 130, target: 160, unit: 'g', color: '#6366f1' },
  carbs: { current: 185, target: 250, unit: 'g', color: '#3b82f6' },
  fat: { current: 52, target: 70, unit: 'g', color: '#eab308' },
};

// ── Today's Meals ────────────────────────────────────
const meals = [
  {
    name: 'Breakfast', icon: <Coffee size={18} />, time: '7:30 AM', completed: true,
    items: [
      { food: 'Oatmeal with Berries', calories: 320, protein: '12g', carbs: '52g', fat: '8g' },
      { food: 'Protein Shake', calories: 180, protein: '30g', carbs: '8g', fat: '3g' },
      { food: 'Boiled Eggs (2)', calories: 140, protein: '12g', carbs: '1g', fat: '10g' },
    ],
  },
  {
    name: 'Lunch', icon: <Sun size={18} />, time: '12:30 PM', completed: true,
    items: [
      { food: 'Grilled Chicken Breast', calories: 280, protein: '42g', carbs: '0g', fat: '8g' },
      { food: 'Brown Rice (1 cup)', calories: 215, protein: '5g', carbs: '45g', fat: '2g' },
      { food: 'Mixed Salad', calories: 85, protein: '3g', carbs: '12g', fat: '4g' },
    ],
  },
  {
    name: 'Snack', icon: <Apple size={18} />, time: '4:00 PM', completed: false,
    items: [
      { food: 'Greek Yogurt', calories: 130, protein: '15g', carbs: '8g', fat: '5g' },
      { food: 'Almonds (30g)', calories: 170, protein: '6g', carbs: '6g', fat: '15g' },
    ],
  },
  {
    name: 'Dinner', icon: <Moon size={18} />, time: '7:30 PM', completed: false,
    items: [
      { food: 'Salmon Fillet', calories: 320, protein: '34g', carbs: '0g', fat: '18g' },
      { food: 'Sweet Potato', calories: 180, protein: '4g', carbs: '42g', fat: '0g' },
      { food: 'Steamed Broccoli', calories: 55, protein: '4g', carbs: '10g', fat: '1g' },
    ],
  },
];

// ── Weekly Plan ──────────────────────────────────────
const weekPlan = [
  { day: 'Mon', highlight: 'High Protein', cal: 2200, status: 'done' },
  { day: 'Tue', highlight: 'Balanced', cal: 2100, status: 'done' },
  { day: 'Wed', highlight: 'Low Carb', cal: 1900, status: 'done' },
  { day: 'Thu', highlight: 'High Protein', cal: 2200, status: 'done' },
  { day: 'Fri', highlight: 'Balanced', cal: 2200, status: 'today' },
  { day: 'Sat', highlight: 'Cheat Day', cal: 2500, status: 'upcoming' },
  { day: 'Sun', highlight: 'Light', cal: 1800, status: 'upcoming' },
];

function CircularProgress({ value, max, color, label, displayVal }: { value: number; max: number; color: string; label: string; displayVal: string }) {
  const pct = Math.min((value / max) * 100, 100);
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="var(--border-color)" strokeWidth="8" />
          <circle cx="50" cy="50" r={radius} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
            strokeDasharray={circumference} strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 1s ease' }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-bold text-[var(--text-primary)]">{displayVal}</span>
        </div>
      </div>
      <p className="text-xs text-[var(--text-tertiary)]">{label}</p>
    </div>
  );
}

export default function DietPlanPage() {
  const [waterGlasses, setWaterGlasses] = useState(5);
  const waterTarget = 8;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Diet Plan</h1>
          <p className="text-sm text-[var(--text-secondary)]">Your personalized nutrition plan by Coach Chris</p>
        </div>
        <Badge variant="info" className="gap-1"><UtensilsCrossed size={14} /> High Protein Plan</Badge>
      </div>

      {/* Macro Summary */}
      <Card>
        <h3 className="font-semibold text-[var(--text-primary)] mb-6">Daily Macro Summary</h3>
        <div className="flex justify-around flex-wrap gap-4">
          <CircularProgress value={macros.calories.current} max={macros.calories.target} color={macros.calories.color} label={`Target: ${macros.calories.target} cal`} displayVal={`${macros.calories.current}`} />
          <CircularProgress value={macros.protein.current} max={macros.protein.target} color={macros.protein.color} label={`Target: ${macros.protein.target}g`} displayVal={`${macros.protein.current}g`} />
          <CircularProgress value={macros.carbs.current} max={macros.carbs.target} color={macros.carbs.color} label={`Target: ${macros.carbs.target}g`} displayVal={`${macros.carbs.current}g`} />
          <CircularProgress value={macros.fat.current} max={macros.fat.target} color={macros.fat.color} label={`Target: ${macros.fat.target}g`} displayVal={`${macros.fat.current}g`} />
        </div>
        <div className="grid grid-cols-4 gap-3 mt-6">
          {[
            { icon: <Flame size={16} />, label: 'Calories', val: `${macros.calories.current}/${macros.calories.target}`, c: 'text-primary-500' },
            { icon: <Beef size={16} />, label: 'Protein', val: `${macros.protein.current}/${macros.protein.target}g`, c: 'text-red-500' },
            { icon: <Wheat size={16} />, label: 'Carbs', val: `${macros.carbs.current}/${macros.carbs.target}g`, c: 'text-blue-500' },
            { icon: <Egg size={16} />, label: 'Fat', val: `${macros.fat.current}/${macros.fat.target}g`, c: 'text-amber-500' },
          ].map(m => (
            <div key={m.label} className="text-center">
              <div className={`${m.c} flex justify-center mb-1`}>{m.icon}</div>
              <p className="text-xs text-[var(--text-tertiary)]">{m.label}</p>
              <p className="text-sm font-semibold text-[var(--text-primary)]">{m.val}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Today's Meals */}
      <div className="space-y-4">
        <h3 className="font-semibold text-[var(--text-primary)]">Today's Meals</h3>
        {meals.map((meal, mi) => (
          <Card key={mi} className={meal.completed ? 'border-green-500/20' : ''}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${meal.completed ? 'bg-emerald-500/10 text-emerald-500' : 'bg-primary-500/10 text-primary-500'}`}>{meal.icon}</div>
                <div>
                  <h4 className="font-semibold text-[var(--text-primary)]">{meal.name}</h4>
                  <p className="text-xs text-[var(--text-tertiary)]">{meal.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-[var(--text-secondary)]">{meal.items.reduce((a, i) => a + i.calories, 0)} cal</span>
                <Badge variant={meal.completed ? 'success' : 'default'}>{meal.completed ? 'Eaten' : 'Upcoming'}</Badge>
              </div>
            </div>
            <div className="space-y-2">
              {meal.items.map((item, ii) => (
                <div key={ii} className="flex items-center justify-between py-2 px-3 bg-[var(--bg-secondary)] rounded-lg">
                  <span className="text-sm text-[var(--text-primary)]">{item.food}</span>
                  <div className="flex gap-4 text-xs text-[var(--text-tertiary)]">
                    <span>{item.calories} cal</span>
                    <span className="text-red-400">P: {item.protein}</span>
                    <span className="text-blue-400">C: {item.carbs}</span>
                    <span className="text-yellow-400">F: {item.fat}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Water Intake */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[var(--text-primary)] flex items-center gap-2"><Droplets size={18} className="text-blue-500" /> Water Intake</h3>
            <span className="text-sm font-medium text-blue-500">{waterGlasses}/{waterTarget} glasses</span>
          </div>
          <div className="w-full h-4 bg-[var(--bg-tertiary)] rounded-full overflow-hidden mb-4">
            <div className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all duration-500" style={{ width: `${(waterGlasses / waterTarget) * 100}%` }} />
          </div>
          <div className="flex items-center justify-center gap-3">
            <Button variant="outline" size="sm" onClick={() => setWaterGlasses(Math.max(0, waterGlasses - 1))}><Minus size={16} /></Button>
            <div className="flex gap-1">
              {Array.from({ length: waterTarget }).map((_, i) => (
                <Droplets key={i} size={20} className={i < waterGlasses ? 'text-blue-500' : 'text-[var(--text-tertiary)] opacity-30'} />
              ))}
            </div>
            <Button variant="outline" size="sm" onClick={() => setWaterGlasses(Math.min(waterTarget, waterGlasses + 1))}><Plus size={16} /></Button>
          </div>
        </Card>

        {/* Weekly Meal Plan */}
        <Card>
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Weekly Meal Plan</h3>
          <div className="space-y-2">
            {weekPlan.map(d => (
              <div key={d.day} className={`flex items-center justify-between py-2.5 px-3 rounded-lg transition-colors
                ${d.status === 'today' ? 'bg-primary-500/10 border border-primary-500/20' : 'bg-[var(--bg-secondary)]'}`}>
                <div className="flex items-center gap-3">
                  <span className={`text-sm font-bold w-8 ${d.status === 'today' ? 'text-primary-500' : 'text-[var(--text-tertiary)]'}`}>{d.day}</span>
                  <span className="text-sm text-[var(--text-primary)]">{d.highlight}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[var(--text-tertiary)]">{d.cal} cal</span>
                  <Badge variant={d.status === 'done' ? 'success' : d.status === 'today' ? 'warning' : 'default'}>
                    {d.status === 'done' ? '✓' : d.status === 'today' ? 'Today' : '—'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
