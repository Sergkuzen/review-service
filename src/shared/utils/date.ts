import {DateTime} from 'luxon';

const formatDate = (date: string) => {
  return DateTime.fromISO(date)
    .toFormat('dd.MM.yyг. в HH:mm')
}

export { formatDate }