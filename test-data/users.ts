export const successfulUsers = [
  'standard_user',
  'problem_user',
  'performance_glitch_user',
  'error_user',
  'visual_user',
] as const;

export const lockedOutUser = 'locked_out_user';

export const defaultPassword = 'secret_sauce';

export type SuccessfulUser = (typeof successfulUsers)[number];
