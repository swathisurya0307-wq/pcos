/**
 * Generates and downloads an .ics file for a 7-day health plan
 */
export function generateCalendarSync(title: string, plan: any[], type: 'Diet' | 'Exercise') {
    const now = new Date();
    const formatDate = (date: Date) => {
        return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    let icsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Aura PCOS//Health Portal//EN',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH'
    ].join('\r\n');

    plan.forEach((day, index) => {
        const startDate = new Date();
        startDate.setDate(now.getDate() + index);
        startDate.setHours(type === 'Diet' ? 8 : 17, 0, 0); // Breakfast at 8am or Workout at 5pm

        const endDate = new Date(startDate);
        endDate.setHours(startDate.getHours() + 1);

        const summary = type === 'Diet'
            ? `Aura Diet: ${day.breakfast} / ${day.lunch}`
            : `Aura Workout: ${day.title} (${day.duration})`;

        const description = type === 'Diet'
            ? `Breakfast: ${day.breakfast}\\nLunch: ${day.lunch}\\nDinner: ${day.dinner}\\nSnack: ${day.snack}\\nTotal Calories: ${day.cals} kcal`
            : `${day.description}\\nDuration: ${day.duration}\\nIntensity: ${day.intensity}\\nEst. Burn: ${day.cals} kcal`;

        icsContent += '\r\n' + [
            'BEGIN:VEVENT',
            `UID:${Date.now()}-${index}@aurapcos.com`,
            `DTSTAMP:${formatDate(now)}`,
            `DTSTART:${formatDate(startDate)}`,
            `DTEND:${formatDate(endDate)}`,
            `SUMMARY:${summary}`,
            `DESCRIPTION:${description}`,
            'STATUS:CONFIRMED',
            'SEQUENCE:0',
            'BEGIN:VALARM',
            'TRIGGER:-PT15M',
            'DESCRIPTION:Reminder',
            'ACTION:DISPLAY',
            'END:VALARM',
            'END:VEVENT'
        ].join('\r\n');
    });

    icsContent += '\r\nEND:VCALENDAR';

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `${title.replace(/\s+/g, '_')}_Plan.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
