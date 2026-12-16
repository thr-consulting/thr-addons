import debug from 'debug';
import {useState} from 'react';
import {Container, Radio, Segment} from 'semantic-ui-react';
import {FormStep as CFormStep, StepProvider} from './index';
import {StoryStepOne as StepOne} from './StoryStepOne';
import {StoryStepTwo as StepTwo} from './StoryStepTwo';

const d = debug('thx.controls.step.step.storiesX');

export default {title: 'Inputs/Step'};

export function FormStep() {
	const [vertical, setVertical] = useState(false);
	return (
		<Container>
			<Segment basic>
				<StepProvider onSubmit={() => {}} vertical={vertical}>
					<CFormStep title="step 1" stepKey="step1" children={<StepOne />} />
					<CFormStep title="step 2" stepKey="step2" children={<StepTwo />} />
					<CFormStep title="step 3" stepKey="step3" children={<div>The End</div>} hidden={state => !state.step1?.checked} />
				</StepProvider>
			</Segment>
			<Segment>
				<Radio label="Vertical" toggle onClick={(e, val) => setVertical(val.checked)} />
			</Segment>
		</Container>
	);
}
