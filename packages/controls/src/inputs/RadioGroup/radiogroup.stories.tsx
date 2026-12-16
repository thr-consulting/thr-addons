import {useArgs} from '@storybook/client-api';
import type {Meta} from '@storybook/react';
import debug from 'debug';
import {Radio} from 'semantic-ui-react';
import {RadioGroup} from './RadioGroup';

export {WithoutRadioGroup} from './WithoutRadioGroup';

const d = debug('thx.controls.inputs.RadioGroup.radiogroup.stories');

export default {
	title: 'Inputs/RadioGroup',
	component: RadioGroup,
	argTypes: {
		value: {type: 'string'},
		onBlur: {type: 'function'},
	},
} as Meta;

export function Main(args) {
	const [, updateArgs] = useArgs();

	return (
		<RadioGroup
			{...args}
			onChange={value => {
				updateArgs({value});
				args.onChange && args.onChange(value);
			}}
		>
			<Radio label="Choice A" value="a" />
			<Radio label="Choice B" value="b" />
		</RadioGroup>
	);
}

Main.args = {
	value: undefined,
};

