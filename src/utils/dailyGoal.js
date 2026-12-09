export const DAILY_READING_GOAL_SECONDS = 5 * 60;
export const DAILY_NEW_WORD_GOAL = 15;
export const DAILY_NEW_WORD_POINTS = 1;
export const BOOK_FINISH_POINTS = 5;

export const getLocalDateKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};
