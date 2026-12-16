import {useArgs} from '@storybook/client-api';
import {useRef} from 'react';
import {Button, Segment} from 'semantic-ui-react';
import {TForm} from './TForm';
import {MyForm, formValidation, type FormType} from './TFormStoryForm';

export function OutsideSubmit(args) {
	const [, updateArgs] = useArgs();
	const formSubmitFn = useRef<(() => Promise<void>) | undefined>(undefined);

	return (
		<>
			<TForm<FormType>
				{...args}
				initialValues={{text: '', nested: {text: ''}, plainInput: ''}}
				validationSchema={formValidation}
				getSubmitFn={sub => (formSubmitFn.current = sub)}
				onSubmit={async (data, formikHelpers) => {
					args.onSubmit(data, formikHelpers);
				}}
			>
				{props => <MyForm {...props} />}
			</TForm>
			<Segment>
				<Button color="orange" onClick={() => formSubmitFn.current && formSubmitFn.current()}>
					Outside Submit
				</Button>
			</Segment>
		</>
	);
}
