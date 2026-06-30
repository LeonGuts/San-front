import Image from 'next/image';
import { ComponentProps } from 'react';

import { Card, CardContent, CardHeader } from '~/shared/components/card';

import { cn } from '~/lib/utils';

type CardProps = {
	iconHref: string;
	title: string;
	description: string;
};

export const WorkPrincipleCard = ({
	iconHref,
	title,
	description,
	className,
	...props
}: CardProps & ComponentProps<'div'>) => (
	<Card className={cn('rounded-4xl', className)} {...props}>
		<CardHeader className="pb-15">
			<Image alt={title} width={36} height={36} src={iconHref} />
		</CardHeader>
		<CardContent>
			<h1 className="text-xl font-semibold mb-4">{title}</h1>
			<span className="font-light">{description}</span>
		</CardContent>
	</Card>
);
