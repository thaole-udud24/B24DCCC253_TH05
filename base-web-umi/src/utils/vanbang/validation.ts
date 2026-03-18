export const requiredRule = (label: string) => ({
  required: true,
  message: `${label} là bắt buộc`,
});

export const maxLengthRule = (label: string, max: number) => ({
  max,
  message: `${label} không được vượt quá ${max} ký tự`,
});