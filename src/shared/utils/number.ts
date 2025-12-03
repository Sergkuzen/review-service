/**
 * Возвращает случайное целое число в диапазоне [min, max)
 * min включительно, max не включается
 */
function getRandomInt(min: number, max: number): number {
  min = Math.ceil(min);   // округляем вверх, чтобы включить min
  max = Math.floor(max);  // округляем вниз, чтобы исключить max
  return Math.floor(Math.random() * (max - min) + min);
}

/**
 * Возвращает случайное целое в диапазоне [min, max], включая max
 */
function getRandomIntInclusive(min: number, max: number): number {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1) + min);
}

/**
 * Устанавливает количество знаков после запятой
 * @example
 * setNumberDecimal(10.466, 2) // 10.47
 * setNumberDecimal(10.463, 2) // 10.46
 */
function setNumberDecimal(num: number, decimals: number = 0): number {
  const factor = Math.pow(10, decimals);
  return Math.round(num * factor) / factor;
}

/**
 * Форматирует число с разделителями разрядов (например, "1000" => "1 000")
 * @param input - Число для форматирования
 * @param locale - Локаль, по которой будет выполнено форматирование (по умолчанию "ru-RU")
 * @param separator - Символ, который будет использоваться в качестве разделителя разрядов (по умолчанию пробел)
 * @returns string
 */
const formatWithSeparators = (input: string, separator: string = ' ', locale: string = 'ru-RU'): string => {
  // Удаляем недопустимые символы, кроме цифр, точек и запятых
  const cleanedInput = input.replace(/[^0-9.,]/g, '');

  // Заменяем запятые на точки
  const standardizedInput = cleanedInput.replace(/,/g, '.');

  // Разбиваем число на целую и дробную части
  const [integerPart, decimalPart] = standardizedInput.split('.');

  // Форматируем целую часть
  const formattedInteger = integerPart
    ? new Intl.NumberFormat(locale, { useGrouping: true }).format(parseInt(integerPart, 10))
    : '';

  // Заменяем стандартный разделитель разрядов на указанный символ
  const formattedWithCustomSeparator = formattedInteger.replace(/\s/g, separator);

  // Собираем результат
  return decimalPart !== undefined
    ? `${formattedWithCustomSeparator}.${decimalPart}`
    : `${formattedWithCustomSeparator}${standardizedInput.endsWith('.') ? '.' : ''}`;
};

/**
 * Преобразовывает число в компактный вид
 * @param num - минимальное число
 * @returns string
 *
 * @example
 * formatToCompact(1000); // "1К"
 */
const formatToCompact = (num: number | string): string => {
  let correctNumber = num;
  if(typeof correctNumber === "string") {
    correctNumber = parseInt(correctNumber);
  }
  if ((correctNumber) < 1000) return num.toString();

  const suffixes = ["", "K", "M", "B", "T", "P", "E"];
  const tier = Math.floor(Math.log10(correctNumber) / 3);

  const scaled = (correctNumber) / Math.pow(1000, tier);
  const formatted = scaled % 1 === 0 ? scaled.toFixed(0) : scaled.toFixed(1);

  return `${formatted}${suffixes[tier]}`;
};

/**
 * Округляет число до большего с заданной точностью
 * @example
 * setNumberCeil(10.45); // 11
 * setNumberCeil(10.465, 2); // 10.47
 */
const setNumberCeil = (num: number, decimals: number = 0): number => {
  const factor = Math.pow(10, decimals);
  return Math.ceil(num * factor) / factor;
};

/**
 * Округляет число до меньшего с заданной точностью
 * @example
 * setNumberFloor(10.45); // 10
 * setNumberFloor(10.465, 2); // 10.46
 */
const setNumberFloor = (num: number, decimals: number = 0): number => {
  const factor = Math.pow(10, decimals);
  return Math.floor(num * factor) / factor;
};


export {
  getRandomInt,
  setNumberDecimal,
  formatWithSeparators,
  formatToCompact,
  setNumberCeil,
  setNumberFloor,
}