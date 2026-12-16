const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

interface MonthDayHeaderProps {
	date: Date;
	changeYear(year: number): void;
	changeMonth(month: number): void;
	decreaseMonth(): void;
	increaseMonth(): void;
	prevMonthButtonDisabled: boolean;
	nextMonthButtonDisabled: boolean;
	decreaseYear(): void;
	increaseYear(): void;
	prevYearButtonDisabled: boolean;
	nextYearButtonDisabled: boolean;
}

export function MonthDayHeader(props: MonthDayHeaderProps) {
	return (
		<>
			<div className="react-datepicker__current-month">{months[props.date.getMonth()]}</div>
			<button
				type="button"
				className="react-datepicker__navigation react-datepicker__navigation--previous"
				aria-label="Previous Month"
				onClick={props.decreaseMonth}
				disabled={props.prevMonthButtonDisabled}
			>
				Previous Month
			</button>
			<button
				type="button"
				className="react-datepicker__navigation react-datepicker__navigation--next"
				aria-label="Next Month"
				onClick={props.increaseMonth}
				disabled={props.nextMonthButtonDisabled}
			>
				Next Month
			</button>
		</>
	);
}
