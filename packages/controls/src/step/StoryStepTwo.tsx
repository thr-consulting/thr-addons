import {Button, Form} from 'semantic-ui-react';

export function StoryStepTwo({onSubmit}) {
	return (
		<Form onSubmit={onSubmit}>
			<Form.Input label="Name" />
			<Button positive type="submit">
				Next
			</Button>
		</Form>
	);
}
