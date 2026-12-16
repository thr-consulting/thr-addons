import type {Meta} from '@storybook/react';
import {Main} from './TFormStoryMain';
import {OutsideSubmit} from './TFormStoryOutsideSubmit';
import {UsingHooks} from './TFormStoryUsingHooks';
import {WithError} from './TFormStoryWithError';

export {Main, OutsideSubmit, UsingHooks, WithError};

export default {
	title: 'Form/TForm',
	argTypes: {
		onSubmit: {type: 'function'},
		onChange: {type: 'function'},
		onValidate: {type: 'function'},
	},
} as Meta;

Main.args = {
	enableReinitialize: false,
	loading: false,
};

WithError.args = {
	...Main.args,
	error: undefined,
};

UsingHooks.args = {
	...Main.args,
};

OutsideSubmit.args = {
	...Main.args,
};
