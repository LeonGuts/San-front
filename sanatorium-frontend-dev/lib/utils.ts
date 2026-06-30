import { type ClassValue, clsx } from 'clsx';
import { CSSProperties } from 'react';
import { twMerge } from 'tailwind-merge';
import { useMediaQuery } from 'usehooks-ts';

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export const useIsMobile = () =>
	useMediaQuery('(max-width: 40rem)', {
		defaultValue: false,
		initializeWithValue: false,
	});

export const useIsMobileSm = () =>
	useMediaQuery('(max-width: 45rem', {
		defaultValue: false,
		initializeWithValue: false,
	});

export const getFlexBasis = (displayItemsCount: number): CSSProperties => ({
	flexBasis: `calc(100%/${displayItemsCount})`,
});
