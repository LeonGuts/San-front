import { CircleCheckIcon, CircleX } from 'lucide-react';
import { ComponentProps } from 'react';

import { Card, CardContent, CardHeader } from '~/shared/components';

import { cn } from '~/lib/utils';

type AdvantageType = {
	title?: string;
	description?: string;
};

export interface AdvantageContentProps extends AdvantageType {
	isPositive?: boolean;
}

export interface AdvantageCardProps extends ComponentProps<'div'> {
	header?: string;
	positiveContent?: AdvantageType;
	negativeContent?: AdvantageType;
}

export const AdvantageContent = ({
	isPositive = false,
	title,
	description,
}: AdvantageContentProps) => (
	<div className="flex flex-col gap-3.5">
		{isPositive ? <CircleCheckIcon stroke="green" /> : <CircleX stroke="red" />}
		<p className="text-xl font-semibold">{title}</p>
		<p>{description}</p>
	</div>
);

export const AdvantageCard = ({
	header,
	positiveContent,
	negativeContent,
	className,
	...props
}: AdvantageCardProps) => (
	<Card
		className={cn('px-8 py-10 gap-3.5 rounded-4xl min-w-80', className)}
		{...props}
	>
		<CardHeader className="text-2xl font-semibold border-b pb-3.5">
			{header}
		</CardHeader>
		<CardContent className="flex flex-col gap-3.5">
			<AdvantageContent isPositive {...positiveContent} />
			<AdvantageContent {...negativeContent} />
		</CardContent>
	</Card>
);
