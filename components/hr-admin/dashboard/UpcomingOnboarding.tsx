import { Calendar } from 'lucide-react';

const onboardingData = [
  { date: 'Oct 24', name: 'Marcus Chen', role: 'Product Designer' },
  { date: 'Oct 28', name: 'Amelia Brooks', role: 'HR Specialist' },
  { date: 'Nov 02', name: 'David Kim', role: 'Software Engineer' },
];

export function UpcomingOnboarding() {
  const getDay = (date: string) => {
    const parts = date.split(' ');
    return parts[1];
  };

  const getMonth = (date: string) => {
    const parts = date.split(' ');
    return parts[0];
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold mb-6">Upcoming Onboarding</h3>
      <div className="space-y-4">
        {onboardingData.map((item, index) => {
          const isFirst = index === 0;
          return (
            <div
              key={item.name}
              className={`flex gap-4 p-4 rounded-lg border ${
                isFirst ? 'border-primary/20 bg-primary/5' : 'border-border'
              }`}
            >
              <div
                className={`flex flex-col items-center justify-center p-2 rounded min-w-[48px] ${
                  isFirst ? 'bg-primary text-white' : 'bg-muted'
                }`}
              >
                <span className="text-[10px] uppercase font-bold">
                  {getMonth(item.date)}
                </span>
                <span className="text-lg font-bold leading-tight">
                  {getDay(item.date)}
                </span>
              </div>
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">{item.role}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}