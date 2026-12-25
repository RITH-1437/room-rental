import { QueryFailedError } from 'typeorm';

function hasCode(error: unknown, code: string): boolean {
  return (
    error instanceof QueryFailedError &&
    (error.driverError as Error & { code?: string }).code === code
  );
}

export const isDuplicateError = (error: unknown) => hasCode(error, 'ER_DUP_ENTRY');
export const isMissingReferenceError = (error: unknown) => hasCode(error, 'ER_NO_REFERENCED_ROW_2');
