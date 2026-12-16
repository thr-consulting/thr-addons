import {useArgs} from '@storybook/client-api';
import {Radio} from 'semantic-ui-react';

export function WithoutRadioGroup(args) {
	const [, updateArgs] = useArgs();
	const val = args.value;

	return (
		<>
			<p>This shows how you can use the Radio component without the group.</p>
			<Radio
				label="Choice A"
				name="radioGroup"
				value="aa"
				checked={val === 'aa'}
				onChange={(e, {value}) => {
					updateArgs({value});
					args.onChange && args.onChange(value);
				}}
			/>
			<Radio
				label="Choice B"
				name="radioGroup"
				value="bb"
				checked={val === 'bb'}
				onChange={(e, {value}) => {
					updateArgs({value});
					args.onChange && args.onChange(value);
				}}
			/>
		</>
	);
}

WithoutRadioGroup.args = {
	value: undefined,
};
