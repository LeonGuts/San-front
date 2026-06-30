import { StaticImageData } from 'next/image';
import { FC } from 'react';

import {
	Button,
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from '~/shared/components';
import { BackgroundImageCard } from '~/shared/components';

import { cn } from '~/lib/utils';

export type PromotionalItemType = {
	title: string;
	description: string;
	actionButtonLabel: string;
	imageSrc: string | StaticImageData;
};

interface PromotionCarouselProps {
	promotionalItems: PromotionalItemType[];
}

export const PromotionCarousel: FC<PromotionCarouselProps> = ({
	promotionalItems,
}) => (
	<Carousel
		opts={{
			loop: true,
		}}
		className="w-full rounded-4xl overflow-hidden"
	>
		<CarouselContent>
			{promotionalItems.map((item, idx) => (
				<CarouselItem key={idx} className="max-w-full max-sm:aspect-5/4">
					<BackgroundImageCard
						src={item.imageSrc}
						imageClassName="h-full md:max-h-[380px] lg:max-h-[460px] max-w-full"
						cardClassName="h-full md:max-h-[380px] lg:max-h-[460px]"
						className={cn(
							'flex pt-10 flex-col gap-5 px-5 items-start select-none',
							'sm:py-20 sm:px-24 lg:py-[120px] lg:max-xl:px-[120px] sm:gap-6'
						)}
					>
						<h3 className="text-white text-2xl sm:text-4xl font-medium max-w-8/9">
							{item.title}
						</h3>
						<p className="text-sm sm:text-lg text-white">{item.description}</p>
						<Button
							variant="black"
							className={cn(
								'bg-transparent text-xs p-3 rounded-xl border border-white',
								'hover:bg-white hover:text-black'
							)}
						>
							{item.actionButtonLabel}
						</Button>
					</BackgroundImageCard>
				</CarouselItem>
			))}
		</CarouselContent>
		<div className="absolute max-sm:left-5 max-sm:bottom-5 max-sm:justify-start max-sm:gap-2 max-sm:top-auto top-1/2 left-10 right-10 flex justify-between">
			<CarouselPrevious className="relative left-0 top-0 translate-0" />
			<CarouselNext className="relative right-0 top-0 translate-0" />
		</div>
	</Carousel>
);
