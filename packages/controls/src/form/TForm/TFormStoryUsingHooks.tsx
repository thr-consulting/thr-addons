import {useArgs} from '@storybook/client-api';
import {MyForm, formValidation, type FormType} from './TFormStoryForm';
import {useTForm} from './useTForm';

export function UsingHooks(args) {
	const [, updateArgs] = useArgs();

	const props = useTForm<FormType>({
		...args,
		initialValues: {
			text: '',
			nested: {
				text: '',
			},
			plainInput: '',
		},
		validationSchema: formValidation,
		onSubmit: data => args.onSubmit(data),
	});

	return <MyForm {...props} />;
}
