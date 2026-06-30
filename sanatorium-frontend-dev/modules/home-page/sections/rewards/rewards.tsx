import Image from 'next/image';

import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
	GenericWrapper,
} from '~/shared/components';
import { CrestImage, MinistryCrestImage } from '~/shared/images';

import { cn } from '~/lib/utils';

import { rewards } from './rewards.config';

export const RewardSection = () => (
	<GenericWrapper
		containerClassName={cn(
			'flex flex-col justify-between gap-12 items-start',
			'lg:items-center lg:gap-35 lg:flex-row'
		)}
	>
		<div>
			<div
				className={cn(
					'flex mb-8 items-start flex-col gap-9',
					'2xl:justify-between  2xl:flex-row'
				)}
			>
				<h2
					className={cn(
						'text-[32px]/tight font-semibold text-left ',
						'max-2xl:order-2'
					)}
				>
					Наш вклад в развитие туризма признан на государственном уровне
				</h2>
				<div className="flex max-2xl:order-1">
					<div className="grow aspect-square h-[100px]">
						<Image
							src={MinistryCrestImage}
							alt="ministry-crest"
							className="h-full w-full object-center object-cover"
						/>
					</div>
					<div className="grow aspect-square h-[100px]">
						<Image
							src={CrestImage}
							alt="crest"
							className="h-full w-full object-center object-cover"
						/>
					</div>
				</div>
			</div>
			<div>
				В 2024 году компания “Санаториум” была удостоена благодарности Главного
				управления спорта и туризма Мингорисполкома за активное участие в
				развитии въездного туризма и значительный вклад в экспорт туристических
				услуг Минска.
				<br />
				<br /> Это признание подтверждает нашу экспертность и ответственность в
				организации комфортного и качественного отдыха. Мы гордимся тем, что
				помогаем людям заботиться о здоровье, выбирая лучшие санатории Беларуси.
			</div>
		</div>
		<Carousel
			opts={{
				loop: true,
			}}
			className={cn('h-fit max-w-[320px] mx-12', '')}
		>
			<CarouselContent>
				{rewards.map((rewardImage, idx) => (
					<CarouselItem key={idx}>
						<div className="w-full rounded-2xl overflow-hidden aspect-[3.2/4.5]">
							<Image
								src={rewardImage}
								alt={'reward' + idx}
								className="h-full w-full object-center object-cover"
							/>
						</div>
					</CarouselItem>
				))}
			</CarouselContent>
			<CarouselPrevious />
			<CarouselNext />
		</Carousel>
	</GenericWrapper>
);
