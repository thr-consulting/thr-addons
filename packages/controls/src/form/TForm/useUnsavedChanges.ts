import {useContext, useEffect} from 'react';
import {TFormUnsavedChangesContext} from './unsavedChangesContext';

export function useUnsavedChanges(formId?: string, isDirty = false, active = true) {
	const setFormDirty = useContext(TFormUnsavedChangesContext);

	useEffect(() => {
		if (formId && setFormDirty) setFormDirty(formId, active && isDirty);
	}, [formId, isDirty, active, setFormDirty]);

	useEffect(() => {
		return () => {
			if (formId && setFormDirty) setFormDirty(formId, false);
		};
	}, [formId, setFormDirty]);
}
