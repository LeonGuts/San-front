import { Slot } from '@radix-ui/react-slot';
import { type VariantProps } from 'class-variance-authority';
import { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

import { buttonVariants } from './button-config';

const Button = ({
	className,
	variant,
	asChild = false,
	...props
}: ComponentProps<'button'> &
	VariantProps<typeof buttonVariants> & {
		asChild?: boolean;
	}) => {
	const Component = asChild ? Slot : 'button';

	return (
		<Component
			data-slot="button"
			className={cn(buttonVariants({ variant, className }))}
			{...props}
		/>
	);
};

export { Button };
