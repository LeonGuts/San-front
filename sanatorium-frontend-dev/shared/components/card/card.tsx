import { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

const Card = ({ className, ...props }: ComponentProps<'div'>) => (
	<div
		data-slot="card"
		className={cn(
			'bg-card text-card-foreground flex flex-col rounded-xl p-6',
			className
		)}
		{...props}
	/>
);

const CardHeader = ({ className, ...props }: ComponentProps<'div'>) => (
	<div
		data-slot="card-header"
		className={cn(
			'@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start',
			className
		)}
		{...props}
	/>
);

const CardTitle = ({ className, ...props }: ComponentProps<'div'>) => (
	<div
		data-slot="card-title"
		className={cn('leading-none font-semibold', className)}
		{...props}
	/>
);

const CardDescription = ({ className, ...props }: ComponentProps<'div'>) => (
	<div
		data-slot="card-description"
		className={cn('text-sm', className)}
		{...props}
	/>
);

const CardAction = ({ className, ...props }: ComponentProps<'div'>) => (
	<div
		data-slot="card-action"
		className={cn(
			'col-start-2 row-span-2 row-start-1 self-start justify-self-end',
			className
		)}
		{...props}
	/>
);

const CardContent = ({ className, ...props }: ComponentProps<'div'>) => (
	<div data-slot="card-content" className={cn(className)} {...props} />
);

const CardFooter = ({ className, ...props }: ComponentProps<'div'>) => (
	<div
		data-slot="card-footer"
		className={cn('flex items-center', className)}
		{...props}
	/>
);

export {
	Card,
	CardHeader,
	CardFooter,
	CardTitle,
	CardAction,
	CardDescription,
	CardContent,
};
