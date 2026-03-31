import { Card, Badge, Button } from '@/components/ui';
import { Calendar, Clock, User } from 'lucide-react';

const schedule = [
  { day: 'Monday', classes: [
    { name: 'Morning Yoga', time: '6:00 AM', trainer: 'Maya J.', spots: '18/25', booked: true },
    { name: 'HIIT Blast', time: '8:00 AM', trainer: 'Chris H.', spots: '30/30', booked: false, full: true },
    { name: 'Boxing', time: '5:00 PM', trainer: 'James P.', spots: '10/15', booked: false },
  ]},
  { day: 'Tuesday', classes: [
    { name: 'Pilates', time: '7:00 AM', trainer: 'Maya J.', spots: '14/20', booked: false },
    { name: 'CrossFit', time: '9:00 AM', trainer: 'Chris H.', spots: '22/25', booked: true },
  ]},
  { day: 'Wednesday', classes: [
    { name: 'Morning Yoga', time: '6:00 AM', trainer: 'Maya J.', spots: '20/25', booked: true },
    { name: 'Zumba', time: '10:00 AM', trainer: 'Nina R.', spots: '18/25', booked: false },
  ]},
];

export default function ClassBookingPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">Class Booking</h1>

      {/* Booked Classes */}
      <Card>
        <h3 className="font-semibold text-[var(--text-primary)] mb-4">Your Booked Classes</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { name: 'Morning Yoga', time: 'Mon, 6:00 AM', trainer: 'Maya J.' },
            { name: 'CrossFit', time: 'Tue, 9:00 AM', trainer: 'Chris H.' },
            { name: 'Morning Yoga', time: 'Wed, 6:00 AM', trainer: 'Maya J.' },
          ].map((c, i) => (
            <div key={i} className="bg-primary-500/5 border border-primary-500/20 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="success">Booked</Badge>
                <Button variant="ghost" size="sm" className="text-red-500 text-xs">Cancel</Button>
              </div>
              <p className="font-medium text-[var(--text-primary)]">{c.name}</p>
              <div className="flex items-center gap-2 mt-2 text-xs text-[var(--text-tertiary)]">
                <Clock size={12} />{c.time}
              </div>
              <div className="flex items-center gap-2 mt-1 text-xs text-[var(--text-tertiary)]">
                <User size={12} />{c.trainer}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Schedule */}
      <div className="space-y-4">
        <h3 className="font-semibold text-[var(--text-primary)]">Available Classes</h3>
        {schedule.map(day => (
          <Card key={day.day} className="p-0 overflow-hidden">
            <div className="px-5 py-3 bg-[var(--bg-secondary)] border-b border-[var(--border-color)]">
              <h4 className="font-semibold text-[var(--text-primary)] text-sm">{day.day}</h4>
            </div>
            <div className="divide-y divide-[var(--border-color)]">
              {day.classes.map((cls, i) => (
                <div key={i} className="flex items-center justify-between px-5 py-3 hover:bg-[var(--hover-bg)] transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-500"><Calendar size={18} /></div>
                    <div>
                      <p className="font-medium text-sm text-[var(--text-primary)]">{cls.name}</p>
                      <p className="text-xs text-[var(--text-tertiary)]">{cls.time} · {cls.trainer} · {cls.spots} spots</p>
                    </div>
                  </div>
                  {cls.booked ? (
                    <Badge variant="success">Booked</Badge>
                  ) : cls.full ? (
                    <Badge variant="danger">Full</Badge>
                  ) : (
                    <Button size="sm">Book</Button>
                  )}
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
