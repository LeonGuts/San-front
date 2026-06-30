import Image from 'next/image';

import {
	BackgroundImageCard,
	Button,
	GenericWrapper,
} from '~/shared/components';
import { FemaleDoctor, HealthOrganizationBackground } from '~/shared/images';

import { cn } from '~/lib/utils';

export const SanatoriumIntroSection = () => (
	<GenericWrapper containerClassName={cn('flex gap-2.5')}>
		<BackgroundImageCard
			src={HealthOrganizationBackground}
			cardClassName={cn('grow min-h-[480px]  max-h-[480px] w-full')}
			className="flex py-10 sm:items-center justify-start px-7 sm:px-12"
			imageClassName="brightness-80"
		>
			<div
				className={cn(
					'flex flex-col gap-10 items-start sm:max-h-80 z-10 w-1/2 xl:w-full',
					'2xl:gap-20'
				)}
			>
				<span
					className={cn(
						'font-medium text-white text-3xl',
						'sm:text-5xl xl:max-2xl:text-4xl'
					)}
				>
					Организация оздоровления и лечения в санаториях Беларуси
				</span>
				<Button
					className={cn(
						'p-3 text-xs font-semibold rounded-xl',
						'max-sm:hidden sm:text-base md:p-4 md:text-lg'
					)}
				>
					Подобрать путевку
				</Button>
			</div>
			<Image
				className="xl:hidden absolute right-0 bottom-0 w-full sm:w-2/3"
				src={FemaleDoctor}
				alt={''}
			/>
		</BackgroundImageCard>
		<BackgroundImageCard
			src={FemaleDoctor}
			cardClassName={cn(
				'hidden grow min-h-[480px] max-h-[480px] w-full bg-primary',
				'xl:block'
			)}
		/>
		{/* <BackgroundImageCard
			src={AlbumFemaleDoctor}
			cardClassName={cn('aspect-7/3', 'md:hidden md:aspect-square')}
		/> */}
	</GenericWrapper>
);
