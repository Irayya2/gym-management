import { useState } from 'react';
import { Card, Badge, Button, Modal } from '@/components/ui';
import { Calendar, Clock, User, CheckCircle, XCircle } from 'lucide-react';

interface ClassItem {
  name: string;
  time: string;
  trainer: string;
  spots: string;
  booked: boolean;
  full?: boolean;
}

interface DaySchedule {
  day: string;
  classes: ClassItem[];
}

const defaultSchedule: DaySchedule[] = [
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
  const [schedule, setSchedule] = useState<DaySchedule[]>(defaultSchedule);
  const [confirmModal, setConfirmModal] = useState<{ type: 'book' | 'cancel'; dayIdx: number; classIdx: number } | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const showToast = (msg: string, type: 'success' | 'error') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleBook = (dayIdx: number, classIdx: number) => {
    setSchedule(prev => {
      const updated = prev.map((day, di) => ({
        ...day,
        classes: day.classes.map((cls, ci) => {
          if (di === dayIdx && ci === classIdx) {
            const [enrolled, total] = cls.spots.split('/').map(Number);
            return { ...cls, booked: true, spots: `${enrolled + 1}/${total}` };
          }
          return cls;
        }),
      }));
      return updated;
    });
    setConfirmModal(null);
    showToast(`Successfully booked ${schedule[dayIdx].classes[classIdx].name}!`, 'success');
  };

  const handleCancel = (dayIdx: number, classIdx: number) => {
    setSchedule(prev => {
      const updated = prev.map((day, di) => ({
        ...day,
        classes: day.classes.map((cls, ci) => {
          if (di === dayIdx && ci === classIdx) {
            const [enrolled, total] = cls.spots.split('/').map(Number);
            return { ...cls, booked: false, spots: `${Math.max(0, enrolled - 1)}/${total}` };
          }
          return cls;
        }),
      }));
      return updated;
    });
    setConfirmModal(null);
    showToast(`Booking cancelled for ${schedule[dayIdx].classes[classIdx].name}`, 'success');
  };

  const bookedClasses = schedule.flatMap((day, di) =>
    day.classes
      .map((cls, ci) => ({ ...cls, dayLabel: day.day, dayIdx: di, classIdx: ci }))
      .filter(cls => cls.booked)
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">Class Booking</h1>

      {/* Toast */}
      {toast && (
        <div className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl animate-fade-in border ${toast.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
          {toast.type === 'success' ? <CheckCircle size={18} /> : <XCircle size={18} />}
          <span className="text-sm font-medium">{toast.msg}</span>
        </div>
      )}

      {/* Booked Classes */}
      <Card>
        <h3 className="font-semibold text-[var(--text-primary)] mb-4">Your Booked Classes ({bookedClasses.length})</h3>
        {bookedClasses.length === 0 ? (
          <p className="text-sm text-[var(--text-tertiary)] text-center py-4">No classes booked yet. Browse available classes below to get started!</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-4">
            {bookedClasses.map((c, i) => (
              <div key={i} className="bg-primary-500/5 border border-primary-500/20 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="success">Booked</Badge>
                  <Button variant="ghost" size="sm" className="text-red-500 text-xs" onClick={() => setConfirmModal({ type: 'cancel', dayIdx: c.dayIdx, classIdx: c.classIdx })}>
                    Cancel
                  </Button>
                </div>
                <p className="font-medium text-[var(--text-primary)]">{c.name}</p>
                <div className="flex items-center gap-2 mt-2 text-xs text-[var(--text-tertiary)]">
                  <Clock size={12} />{c.dayLabel}, {c.time}
                </div>
                <div className="flex items-center gap-2 mt-1 text-xs text-[var(--text-tertiary)]">
                  <User size={12} />{c.trainer}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Schedule */}
      <div className="space-y-4">
        <h3 className="font-semibold text-[var(--text-primary)]">Available Classes</h3>
        {schedule.map((day, dayIdx) => (
          <Card key={day.day} className="p-0 overflow-hidden">
            <div className="px-5 py-3 bg-[var(--bg-secondary)] border-b border-[var(--border-color)]">
              <h4 className="font-semibold text-[var(--text-primary)] text-sm">{day.day}</h4>
            </div>
            <div className="divide-y divide-[var(--border-color)]">
              {day.classes.map((cls, classIdx) => (
                <div key={classIdx} className="flex items-center justify-between px-5 py-3 hover:bg-[var(--hover-bg)] transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-500"><Calendar size={18} /></div>
                    <div>
                      <p className="font-medium text-sm text-[var(--text-primary)]">{cls.name}</p>
                      <p className="text-xs text-[var(--text-tertiary)]">{cls.time} · {cls.trainer} · {cls.spots} spots</p>
                    </div>
                  </div>
                  {cls.booked ? (
                    <div className="flex items-center gap-2">
                      <Badge variant="success">Booked</Badge>
                      <Button variant="ghost" size="sm" className="text-red-500 text-xs" onClick={() => setConfirmModal({ type: 'cancel', dayIdx, classIdx })}>
                        Cancel
                      </Button>
                    </div>
                  ) : cls.full ? (
                    <Badge variant="danger">Full</Badge>
                  ) : (
                    <Button size="sm" onClick={() => setConfirmModal({ type: 'book', dayIdx, classIdx })}>Book</Button>
                  )}
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Confirmation Modal */}
      {confirmModal && (
        <Modal
          isOpen={Boolean(confirmModal)}
          onClose={() => setConfirmModal(null)}
          title={confirmModal.type === 'book' ? 'Confirm Booking' : 'Cancel Booking'}
          size="sm"
        >
          <div className="space-y-4">
            <p className="text-sm text-[var(--text-secondary)]">
              {confirmModal.type === 'book'
                ? `Book "${schedule[confirmModal.dayIdx].classes[confirmModal.classIdx].name}" on ${schedule[confirmModal.dayIdx].day} at ${schedule[confirmModal.dayIdx].classes[confirmModal.classIdx].time}?`
                : `Cancel your booking for "${schedule[confirmModal.dayIdx].classes[confirmModal.classIdx].name}" on ${schedule[confirmModal.dayIdx].day}?`
              }
            </p>
            <div className="flex gap-2 pt-2">
              <Button
                className="flex-1 gap-2"
                variant={confirmModal.type === 'cancel' ? 'danger' : 'primary'}
                onClick={() => confirmModal.type === 'book'
                  ? handleBook(confirmModal.dayIdx, confirmModal.classIdx)
                  : handleCancel(confirmModal.dayIdx, confirmModal.classIdx)
                }
              >
                {confirmModal.type === 'book' ? <><CheckCircle size={16} /> Confirm Booking</> : <><XCircle size={16} /> Cancel Booking</>}
              </Button>
              <Button variant="outline" onClick={() => setConfirmModal(null)}>Go Back</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
