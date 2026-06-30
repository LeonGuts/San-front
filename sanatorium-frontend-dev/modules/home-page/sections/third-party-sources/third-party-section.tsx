import Image from 'next/image';

import {
	BackgroundImageCard,
	Button,
	GenericWrapper,
} from '~/shared/components';
import {
	HealthOrganizationBackground,
	PhoneTelegram,
	PhoneTelegramDirectly,
} from '~/shared/images';

import { cn } from '~/lib/utils';

export const ThirdPartySection = () => (
	<GenericWrapper
		containerClassName={cn('flex flex-col gap-2.5', 'md:flex-row')}
		className="sm:overflow-visible"
	>
		<BackgroundImageCard
			src={HealthOrganizationBackground}
			cardClassName={cn('aspect-2/3 w-full sm:max-h-[420px] overflow-visible')}
			imageClassName="rounded-4xl brightness-50"
			className={cn(
				'flex justify-between items-start py-10 px-8 ',
				'xl:px-10 xl:py-14'
			)}
		>
			<div className="flex flex-col gap-6 sm:justify-between items-start sm:max-w-2/3 h-full">
				<p
					className={cn(
						'text-white leading-10 text-2xl font-semibold',
						'sm:text-4xl lg:text-5xl sm:text-[2.5rem] sm:leading-11'
					)}
				>
					За актуальными предложениями санаториев вы можете следить в нашем{' '}
					<span className="text-wrap text-primary max-sm:block">
						телеграм канале
					</span>
				</p>
				<Button
					className={cn(
						'p-3 text-xs font-semibold rounded-xl',
						'sm:text-base sm:p-4 lg:text-lg'
					)}
				>
					Перейти в телеграм-канал
				</Button>
			</div>
			<Image
				className={cn(
					'absolute right-1/10 max-w-2/5 hidden z-10',
					'sm:block sm:right-1/20 lg:max-w-3/10 2xl:-top-1/16'
				)}
				src={PhoneTelegram}
				alt={''}
			/>
			<Image
				className={cn(
					'absolute left-9 top-3/5 w-1/2',
					'sm:hidden md:-bottom-1/12 md:top-auto md:max-w-1/3 md:max-lg:-right-[10px] lg:-top-1/12 lg:max-w-3/10'
				)}
				src={PhoneTelegramDirectly}
				alt={''}
			/>
		</BackgroundImageCard>
	</GenericWrapper>
);
