import {Form} from 'semantic-ui-react';
import {object, string} from 'yup';
import type {TFormProps} from './types';

// Yup Validation
export const formValidation = object().shape({
	text: string().required('Text is required'),
	nested: object().shape({
		text: string().required('Nested text is required'),
	}),
	plainInput: string(),
	customInput: string(),
});

export interface FormType {
	text: string;
	nested: {
		text: string;
	};
	plainInput: string;
}

export function MyForm(props: TFormProps<FormType>) {
	const {values, handleChange, handleSubmit, handleBlur, hasWarnings, fieldError, formError, submitDisabled, isSubmitting, renderWarnings} = props;

	return (
		<Form error={formError} warning={hasWarnings} onSubmit={handleSubmit}>
			<Form.Field width={6} error={fieldError('text')}>
				<label>Enter some text</label>
				<input name="text" value={values.text} onChange={handleChange} onBlur={handleBlur} />
			</Form.Field>
			<Form.Field width={6} error={fieldError('nested')}>
				<label>Enter some nested text</label>
				<input name="nested.text" value={values.nested.text} onChange={handleChange} onBlur={handleBlur} />
			</Form.Field>
			<Form.Field error={fieldError('plainInput')}>
				<label>Plain input</label>
				<input name="plainInput" value={values.plainInput} onChange={handleChange} onBlur={handleBlur} />
			</Form.Field>
			<Form.Button disabled={submitDisabled} type="submit" loading={isSubmitting}>
				Submit
			</Form.Button>
			{renderWarnings()}
		</Form>
	);
}
