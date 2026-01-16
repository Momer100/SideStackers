// Date utilities for consistent blog post dating

export const getCurrentPostDate = (): string => {
  return getTodaysDate();
};

export const formatDateForDisplay = (date: string): string => {
  return date;
};

// For future posts, you can use this function to get the current date
// and format it consistently across all blog posts
export const getTodaysDate = (): string => {
  const today = new Date();
  const options: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  };
  return today.toLocaleDateString('en-US', options);
};
