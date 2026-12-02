import {createContext} from 'react';

export type TFormUnsavedChangesHandler = (formId: string, isDirty: boolean) => void;

export const TFormUnsavedChangesContext = createContext<TFormUnsavedChangesHandler | null>(null);
