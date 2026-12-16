import {FieldArray} from 'formik';
import {TableInputTable, type TableInputProps} from './TableInputTable';

export type {TableCellProps} from './TableInputTable';

/**
 * Can be used in a TForm as a Table Input.
 * @param props
 * @constructor
 */
export function TableInput<A extends Record<string, unknown>>(props: TableInputProps<A>) {
	return <FieldArray name={props.name} render={arrayHelpers => <TableInputTable arrayHelpers={arrayHelpers} {...props} />} />;
}
