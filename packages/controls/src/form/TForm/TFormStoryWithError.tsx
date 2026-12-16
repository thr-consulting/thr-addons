import {useArgs} from '@storybook/client-api';
import {useState} from 'react';
import {Button, ButtonGroup, Segment} from 'semantic-ui-react';
import {TForm} from './TForm';
import {MyForm, formValidation, type FormType} from './TFormStoryForm';

interface ApolloError {
	message?: string;
	graphQLErrors?: {
		message?: string;
	}[];
}

const sampleGraphqlError: (ApolloError | undefined)[] = [
	undefined,
	{message: 'Sample Graphql Error 1'},
	{
		message: 'Sample Graphql Error 2',
		graphQLErrors: [{message: 'Graphql Sub Error 2-A'}, {message: 'Graphql Sub Error 2-B'}],
	},
];

export function WithError(args) {
	const [, updateArgs] = useArgs();
	const [graphqlError, setGraphqlError] = useState(0);

	return (
		<>
			<TForm<FormType>
				{...args}
				error={sampleGraphqlError[graphqlError]}
				initialValues={{text: '', nested: {text: ''}, plainInput: ''}}
				validationSchema={formValidation}
				onSubmit={data => {
					return new Promise((resolve, reject) => {
						setTimeout(() => {
							if (graphqlError === 0) {
								args.onSubmit(data);
								resolve(data);
							} else {
								updateArgs({error: sampleGraphqlError[graphqlError]});
								reject();
							}
						}, 1000);
					});
				}}
			>
				{props => <MyForm {...props} />}
			</TForm>
			<Segment>
				<ButtonGroup vertical>
					<Button
						color={graphqlError === 0 ? 'green' : 'blue'}
						onClick={() => {
							setGraphqlError(0);
							updateArgs({error: undefined});
						}}
					>
						Clear GraphQL Error
					</Button>
					<Button
						color={graphqlError === 1 ? 'green' : 'blue'}
						onClick={() => {
							setGraphqlError(1);
							updateArgs({error: undefined});
						}}
					>
						Simulate GraphQL Error 1
					</Button>
					<Button
						color={graphqlError === 2 ? 'green' : 'blue'}
						onClick={() => {
							setGraphqlError(2);
							updateArgs({error: undefined});
						}}
					>
						Simulate GraphQL Error 2
					</Button>
				</ButtonGroup>
			</Segment>
		</>
	);
}
