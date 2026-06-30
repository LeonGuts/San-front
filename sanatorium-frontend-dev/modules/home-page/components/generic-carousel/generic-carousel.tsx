import { JSX } from 'react';

import {
	Carousel,
	CarouselContent,
	CarouselControls,
	CarouselItem,
} from '~/shared/components';

import { cn, getFlexBasis } from '~/lib/utils';

interface GenericCarouselProps<T> {
	header: JSX.Element;
	displayItemsCount?: number;
	items: T[];
	renderItem: (props: T) => JSX.Element;
	className?: string;
	headerClassName?: string;
}

export const GenericCarousel = <T extends object | string | number>({
	header,
	displayItemsCount = 3,
	items,
	renderItem,
	className,
	headerClassName,
}: GenericCarouselProps<T>) => (
	<Carousel
		opts={{
			align: 'start',
			loop: false,
		}}
		className={cn('max-w-full', className)}
	>
		<div className={cn('flex justify-between mb-18 ', headerClassName)}>
			{header}
			<CarouselControls />
		</div>
		<CarouselContent containerClassName={'max-2xl:overflow-visible'}>
			{items.map((item, idx) => (
				<CarouselItem key={idx} style={getFlexBasis(displayItemsCount)}>
					{renderItem(item)}
				</CarouselItem>
			))}
		</CarouselContent>
	</Carousel>
);
