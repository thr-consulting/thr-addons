import {useArgs} from '@storybook/client-api';
import {TForm} from './TForm';
import {MyForm, formValidation, type FormType} from './TFormStoryForm';

export function Main(args) {
	const [, updateArgs] = useArgs();

	return (
		<TForm<FormType>
			{...args}
			initialValues={{text: '', nested: {text: ''}, plainInput: ''}}
			validationSchema={formValidation}
			onSubmit={async (data, helpers) => {
				args.onSubmit(data, helpers);
			}}
		>
			{props => <MyForm {...props} />}
		</TForm>
	);
}
