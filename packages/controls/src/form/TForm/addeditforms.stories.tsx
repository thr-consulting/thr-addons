import type {Meta} from '@storybook/react';
import {AddressCreateForm} from './AddressCreateForm';
import {AddressEditForm} from './AddressEditForm';

export {AddressCreateForm, AddressEditForm};

export default {
	title: 'Form/Add and Edit Forms',
	argTypes: {
		onSubmit: {type: 'function'},
		onChange: {type: 'function'},
		onValidate: {type: 'function'},
	},
} as Meta;

AddressCreateForm.args = {
	enableReinitialize: false,
	loading: false,
};

AddressEditForm.args = {
	enableReinitialize: false,
	loading: false,
};
