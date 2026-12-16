import {Button, Form} from 'semantic-ui-react';
import {TForm} from '../form/TForm';

export function StoryStepOne({onSubmit, values: propValues}) {
	return (
		<TForm initialValues={propValues} onSubmit={onSubmit}>
			{({handleSubmit, setFieldValue, values}) => {
				return (
					<Form onSubmit={handleSubmit}>
						<Form.Input label="Reveal Step 3">
							<Form.Radio toggle checked={values.checked} onClick={(e, val) => setFieldValue('checked', val.checked)} />
						</Form.Input>
						<Button positive type="submit">
							Next
						</Button>
					</Form>
				);
			}}
		</TForm>
	);
}
