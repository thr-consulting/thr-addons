import {Form, Input} from 'semantic-ui-react';
import {number, object, string} from 'yup';
import type {TFormProps} from './types';

interface LockedEditForm {
	id: string;
	version: number;
}

function lockedEditFormValidation(a: any) {
	return a.clone().shape({
		id: string().required(),
		version: number().required(),
	});
}

/* ***************************************************************************** */

export const addressFormValidation = object().shape({
	line1: string().required(),
	line2: string().notRequired(),
});
export const addressEditFormValidation = lockedEditFormValidation(addressFormValidation);

export interface AddressFormType {
	line1: string;
	line2?: string;
}

export type AddressEditFormType = AddressFormType & LockedEditForm;

export function AddressForm<T extends AddressFormType>(props: TFormProps<T>) {
	const {handleSubmit, formError, hasWarnings, values, handleChange, handleBlur, submitDisabled, isSubmitting} = props;

	return (
		<Form onSubmit={handleSubmit} error={formError} warning={hasWarnings}>
			<Form.Field width={6}>
				<label>Line 1</label>
				<Input name="line1" value={values.line1} onChange={handleChange} onBlur={handleBlur} />
			</Form.Field>
			<Form.Field width={6}>
				<label>Line 2</label>
				<Input name="line2" value={values.line2} onChange={handleChange} onBlur={handleBlur} />
			</Form.Field>
			<Form.Button disabled={submitDisabled} type="submit" loading={isSubmitting}>
				Submit
			</Form.Button>
		</Form>
	);
}
