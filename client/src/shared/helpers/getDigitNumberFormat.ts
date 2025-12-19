export function getDigitNumberFormat(value: number) {
    return new Intl.NumberFormat('ru-RU').format(value)
}