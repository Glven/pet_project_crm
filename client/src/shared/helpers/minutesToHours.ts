export function minutesToHours(minutes: number) {
    if (!minutes && minutes !== 0) return '00:00';

    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    const formattedHours = hours.toString().padStart(2, '0');
    const formattedMinutes = mins.toString().padStart(2, '0');

    return `${formattedHours}:${formattedMinutes}`;
}