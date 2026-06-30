import { MapPin, Star, Users } from 'lucide-react';
import Image, { StaticImageData } from 'next/image';
import { ComponentProps, ReactElement } from 'react';

import { Button, Card } from '~/shared/components';

import { cn } from '~/lib/utils';

type Facility = { icon: ReactElement; text: string };

export interface Recomendation {
	name: string;
	rating: number;
	facilities: Facility[];
	image: string | StaticImageData;
	price: number;
	fullPrice: number;
}

export interface RecomendationCardProps
	extends ComponentProps<'div'>,
		Recomendation {}

const formatNumber = (number: number) => {
	const formatter = new Intl.NumberFormat('ru-RU', {
		style: 'decimal',
		useGrouping: true,
	});
	const formatted = formatter.format(number).replace(/,/g, ' ');
	return formatted;
};

export const RecomendationCard = ({
	price,
	fullPrice,
	name,
	rating,
	facilities,
	image,
	className,
	...props
}: RecomendationCardProps) => (
	<Card
		className={cn(
			'p-5 pb-6 gap-3.5 rounded-3xl max-xs:min-w-xs  min-w-sm',
			className
		)}
		{...props}
	>
		<div className="relative">
			<Image className="rounded-2xl" src={image} alt={''}></Image>
			<div className="absolute top-5 left-5 right-5 flex justify-between">
				<div className="flex gap-1">
					{[...Array(rating)].map((_, i) => (
						<Star
							key={i}
							className="text-primary saturate-50 fill-primary brightness-150"
						/>
					))}
				</div>
				<Button className="rounded-full aspect-square w-12 text-lg">%</Button>
			</div>
			<div className="flex gap-2.5 items-center border rounded-full p-3 absolute bottom-5 left-5 bg-white">
				<MapPin size={17} className="text-primary" />
				<span className="font-medium">{name}</span>
			</div>
		</div>
		<p className="text-2xl font-semibold">Что включено:</p>
		<div className="flex flex-wrap gap-2.5">
			{facilities.map(({ icon, text }, i) => (
				<div
					className="flex gap-2.5 items-center border rounded-xl p-1.5"
					key={i}
				>
					{icon}
					<span className="font-medium">{text}</span>
				</div>
			))}
		</div>
		<div className="flex justify-between items-end">
			<div className="flex flex-col font-medium">
				<span className="text-3xl font-bold">{formatNumber(price)} ₽</span>
				<span className="text-xl line-through text-secondary-foreground">
					{formatNumber(fullPrice)} ₽
				</span>
				<div className="flex gap-2 items-center">
					<Users className="text-primary fill-primary" size={16} />
					<span className="text-sm font-normal">стоимость за 2 человека</span>
				</div>
			</div>
			<Button className="px-7 py-4 rounded-2xl font-medium">Подробнее</Button>
		</div>
	</Card>
);
