import {Icon} from 'semantic-ui-react';

export function HoverStoryTrashIcon({onClick}: {onClick: () => void}) {
	return <Icon name="trash alternate" color="red" style={{cursor: 'pointer'}} onClick={onClick} />;
}
