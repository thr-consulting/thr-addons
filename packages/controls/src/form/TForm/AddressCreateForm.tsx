import {useArgs} from '@storybook/client-api';
import {AddressForm, addressFormValidation, type AddressFormType} from './AddressStoryForm';
import {useTForm} from './useTForm';

export function AddressCreateForm(args: {onSubmit: (value: any) => any}) {
	const [, updateArgs] = useArgs();

	const tform = useTForm<AddressFormType>({
		initialValues: {line1: '', line2: ''},
		validationSchema: addressFormValidation,
		onSubmit(value) {
			args.onSubmit(addressFormValidation.validateSync(value, {stripUnknown: true}));
		},
	});

	return <AddressForm {...tform} />;
}
