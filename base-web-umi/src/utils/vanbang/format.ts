export const formatDate = (value?: string) => {
  if (!value) return '';
  return value;
};

export const formatNumber = (value?: number) => {
  if (value === null || value === undefined) return '';
  return `${value}`;
};