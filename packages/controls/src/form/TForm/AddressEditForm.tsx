import {useArgs} from '@storybook/client-api';
import {AddressForm, addressEditFormValidation, type AddressEditFormType} from './AddressStoryForm';
import type {TFormConfig} from './types';
import {useTForm} from './useTForm';

export function AddressEditForm(args: TFormConfig<AddressEditFormType>) {
	const [, updateArgs] = useArgs();

	const tform = useTForm<AddressEditFormType>({
		...args,
		initialValues: {line1: '', line2: ''},
		validationSchema: addressEditFormValidation,
		async onSubmit(value, helpers) {
			await args.onSubmit(addressEditFormValidation.validateSync(value, {stripUnknown: true}), helpers);
		},
	});

	return <AddressForm {...tform} />;
}
