import { useState } from 'react';
import { Calendar, Clock, X } from 'lucide-react';
import { ScheduledDelivery } from '../types/store';

interface DeliveryTimingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTiming: (timing: ScheduledDelivery) => void;
}

const TIME_SLOTS = [
  '17:00 - 18:00',
  '18:00 - 19:00',
  '19:00 - 20:00',
  '20:00 - 21:00',
  '21:00 - 22:00',
  '22:00 - 23:00',
];

export function DeliveryTimingModal({
  isOpen,
  onClose,
  onSelectTiming,
}: DeliveryTimingModalProps) {
  const [schedulingMode, setSchedulingMode] = useState(false);
  const [selectedDay, setSelectedDay] = useState<'Hoje' | 'Amanhã'>('Hoje');
  const [selectedSlot, setSelectedSlot] = useState<string>(TIME_SLOTS[2]);

  if (!isOpen) return null;

  const handleClose = () => {
    setSchedulingMode(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="delivery-modal-title"
    >
      <div
        className="bg-white rounded-2xl max-w-[360px] w-full p-6 shadow-2xl relative text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Fechar"
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {!schedulingMode ? (
          <>
            {/* Light slate-blue exclamation circle icon matching Screenshot 7 */}
            <div className="w-16 h-16 rounded-full border-[3px] border-[#92B8CE] flex items-center justify-center mx-auto text-[#92B8CE]">
              <span className="text-3xl font-light leading-none select-none">!</span>
            </div>

            <h2
              id="delivery-modal-title"
              className="font-display text-[23px] font-bold text-[#4A4A4A] leading-tight mt-5"
            >
              Deseja que
              <br />
              entregamos agora?
            </h2>

            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() => onSelectTiming({ mode: 'now' })}
                className="w-full max-w-[205px] mx-auto block bg-[#068A06] hover:bg-[#057505] text-white font-bold text-[15px] py-3 px-5 rounded-lg shadow-xs transition-colors active:scale-[0.98] cursor-pointer"
              >
                Sim, por favor!
              </button>

              <button
                type="button"
                onClick={() => setSchedulingMode(true)}
                className="w-full bg-[#F03E47] hover:bg-[#DC313A] text-white font-bold text-[15px] py-3 px-4 rounded-lg shadow-xs transition-colors active:scale-[0.98] cursor-pointer"
              >
                Não, quero agendar a entrega!
              </button>
            </div>
          </>
        ) : (
          <div className="text-left space-y-4 pt-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#FFCC00]/20 text-[#C99A00] flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h2
                  id="delivery-modal-title"
                  className="font-display text-[18px] font-bold text-[#333333]"
                >
                  Agendar entrega
                </h2>
                <p className="text-xs text-[#666666]">Escolha o dia e horário preferido</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(['Hoje', 'Amanhã'] as const).map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`py-2.5 rounded-lg text-sm font-bold border transition-colors cursor-pointer ${
                    selectedDay === day
                      ? 'bg-[#FFCC00] border-[#FFCC00] text-[#222222]'
                      : 'bg-white border-gray-300 text-gray-600 hover:border-gray-400'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>

            <div>
              <p className="text-xs font-semibold text-[#555555] mb-2 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                Horários disponíveis
              </p>
              <div className="grid grid-cols-2 gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-2 px-2 rounded-lg text-xs font-semibold border tabular-nums transition-colors cursor-pointer ${
                      selectedSlot === slot
                        ? 'border-[#16803C] bg-[#E3F9E5] text-[#16803C]'
                        : 'border-gray-200 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={() =>
                  onSelectTiming({
                    mode: 'scheduled',
                    day: selectedDay,
                    timeSlot: selectedSlot,
                  })
                }
                className="w-full bg-[#068A06] hover:bg-[#057505] text-white font-bold text-sm py-3 rounded-lg cursor-pointer"
              >
                Confirmar agendamento
              </button>
              <button
                type="button"
                onClick={() => setSchedulingMode(false)}
                className="w-full text-xs font-semibold text-gray-500 hover:text-gray-800 py-1.5 cursor-pointer"
              >
                Voltar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
