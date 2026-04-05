import type { Dispatch, SetStateAction } from 'react'

export interface IDatePickerState {
	dates: {
		year: number
		month: number
		day?: number
	}[]
	setDates: Dispatch<
		SetStateAction<
			{
				year: number
				month: number
				day?: number
			}[]
		>
	>
}

export interface IDatePickerHook extends IDatePickerState {
	start: {
		year: number
		month: number
		day?: number
	}
	end?: {
		year: number
		month: number
		day?: number
	}
	excludes?: { year?: number; month?: number }[]
}
